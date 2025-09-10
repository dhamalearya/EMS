import express from 'express';
import {
  CreateTableCommand,
  DynamoDBClient,
  ScanCommand,
} from '@aws-sdk/client-dynamodb';

import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand, DeleteCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import WebSocket from 'ws';




const app = express();
app.use(cors());
app.use(express.json());
const port =  3000;


const client = new DynamoDBClient({
  region: 'ap-southeast-2', 
  endpoint: 'http://localhost:8000', 
});
const db = DynamoDBDocumentClient.from(client);





app.get('/createTable', async (req, res) => {
  const params = {
    TableName: 'Users',
    KeySchema: [{ AttributeName: 'email', KeyType: 'HASH' }],
    AttributeDefinitions: [{ AttributeName: 'email', AttributeType: 'S' }],
    ProvisionedThroughput: {
      ReadCapacityUnits: 10,
      WriteCapacityUnits: 10,
    },
  };

  try {
    const data = await db.send(new CreateTableCommand(params));
    res.status(200).json({ message: 'Table created successfully', info: data });
  } catch (error) {
    res
      .status(400)
      .json({ message: 'Failed to create table', error: error.message });
  }
});
const JWT_SECRET = 'your_jwt_secret'; 

app.get('/createTable', async (req, res) => {
  const params = {
    TableName: 'Users',
    KeySchema: [{ AttributeName: 'email', KeyType: 'HASH' }],
    AttributeDefinitions: [{ AttributeName: 'email', AttributeType: 'S' }],
    ProvisionedThroughput: {
      ReadCapacityUnits: 10,
      WriteCapacityUnits: 10,
    },
  };

  try {
    const data = await db.send(new CreateTableCommand(params));
    res.status(200).json({ message: 'Table created successfully', info: data });
  } catch (error) {
    res.status(400).json({ message: 'Failed to create table', error: error.message });
  }
});

app.post('/register', async (req, res) => {
  const { fullname, email, username, password } = req.body;

  if (!email || !password || !fullname || !username) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const params = {
      TableName: 'Users',
      Item: {
        fullname,
        email,
        username,
        password: hashedPassword,
      },
    };

    await db.send(new PutCommand(params));
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const params = {
      TableName: 'Users',
      Key: { email },
    };

    const { Item: user } = await db.send(new GetCommand(params));

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ email: user.email }, JWT_SECRET, );

    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});


app.post('/addEmployee', async (req, res) => {
  const params = {
    TableName: 'Employees',
    Item: {
      id: req.body.id,
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      email: req.body.email,
      contactNumber: req.body.contactNumber,
      address: req.body.address,
      dob: req.body.dob,
      employeeType: req.body.employeeType,
      skills: req.body.skills,
      position: req.body.position,
      salary: req.body.salary,
      
    },
  };

  try {
    const data = await db.send(new PutCommand(params));
    res.status(200).json({ message: 'Employee added successfully', info: data });
  } catch (error) {
    res
      .status(400)
      .json({ message: 'Failed to add employee', error: error.message });
  }
});


 app.get('/getAllEmployees', async (req, res) => {
    const params = {
      TableName: 'Employees',
    };
  
    try {
      const data = await db.send(new ScanCommand(params));
  
      const stringifiedItems = data.Items.map((item) => {
        const stringifiedItem = {};
  
        for (const key in item) {
          if (item[key] && item[key].S) {
            stringifiedItem[key] = item[key].S;
          } else if (item[key] && item[key].N) {
            stringifiedItem[key] = item[key].N;
          } else if (item[key] && item[key].L) {
            stringifiedItem[key] = item[key].L.map(subItem => subItem.S).join(', ');
          } else {
            stringifiedItem[key] = item[key];
          }
        }
  
        return stringifiedItem;
      });
  
      res.status(200).json(stringifiedItems);
    } catch (error) {
      res.status(400).json({ message: 'Failed to fetch employees', error: error.message });
    }
  });

app.get('/getEmployee/:id', async (req, res) => {
    const EmployeeID = req.params.id;

    const params = {
        TableName: 'Employees',
        Key: {  id: EmployeeID },
    };

    try {
        const employee = await db.send(new GetCommand(params)); 
        if (!employee.Item) {
            res.status(404).json({ message: 'Employee not found' });
        } else {
            res.status(200).json(employee.Item);
        }
    } catch (error) {
        console.error("Error fetching employee:", error);
        res.status(500).json({ message: 'Error fetching employee', error });
    }
});

app.patch('/updateEmployee/:id', async (req, res) => {
    const EmployeeID = req.params.id; // Get the Employee ID from URL params
    const updateFields = req.body;    // Get the fields to update from the request body
  
    if (!EmployeeID) {
      return res.status(400).json({ message: "Employee ID is required." });
    }
  
    if (!updateFields || Object.keys(updateFields).length === 0) {
      return res.status(400).json({ message: "No fields provided for update." });
    }
  
    // Exclude the 'id' field from being updated
    delete updateFields.id;
  
    const params = {
      TableName: 'Employees',
      Key: { id: EmployeeID },
      UpdateExpression: '',
      ExpressionAttributeNames: {},
      ExpressionAttributeValues: {},
      ReturnValues: 'UPDATED_NEW',
    };
  
    const updateExp = [];
    for (const [key, value] of Object.entries(updateFields)) {
      params.ExpressionAttributeNames[`#${key}`] = key;
      params.ExpressionAttributeValues[`:${key}`] = value;
      updateExp.push(`#${key} = :${key}`);
    }
  
    params.UpdateExpression = `SET ${updateExp.join(', ')}`;
  
    try {
      console.log("Params:", params); // Debug log to check the final params
      const data = await db.send(new UpdateCommand(params));
      res.status(200).json({ message: 'Employee updated successfully', updatedFields: data.Attributes });
    } catch (error) {
      console.error("DynamoDB Update Error:", error.message);
      res.status(400).json({ message: 'Failed to update employee', error: error.message });
    }
  });

app.delete('/deleteEmployee/:id', async (req, res) => {
    const EmployeeID = req.params.id;

    const params = {
        TableName: 'Employees',
        Key: { id: EmployeeID },
    };

    try {
        const data = await db.send(new DeleteCommand(params));
        res.status(200).json({ message: 'Employee deleted successfully', info: data });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete employee', error: error.message });
    }
});
app.get('/getAllUsers', async (req, res) => {
  const params = {
    TableName: 'Users',
  };

  try {
    const data = await db.send(new ScanCommand(params));

    const stringifiedItems = data.Items.map((item) => {
      const stringifiedItem = {};

      for (const key in item) {
        if (item[key] && item[key].S) {
          stringifiedItem[key] = item[key].S;
        } else if (item[key] && item[key].N) {
          stringifiedItem[key] = item[key].N;
        } else if (item[key] && item[key].L) {
          stringifiedItem[key] = item[key].L.map(subItem => subItem.S).join(', ');
        } else {
          stringifiedItem[key] = item[key];
        }
      }

      return stringifiedItem;
    });

    res.status(200).json(stringifiedItems);
  } catch (error) {
    res.status(400).json({ message: 'Failed to fetch employees', error: error.message });
  }
});



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
