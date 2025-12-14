import React, { useState, useEffect } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

const App = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3000/taskmanager/gettask');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const addTask = async () => {
    if (!task.trim()) return;
    
    console.log('Adding task:', task);
    try {
      const response = await fetch('http://localhost:3000/taskmanager/addtask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          task: task,
          completed: false
        })
      });
      
      console.log('Response status:', response.status);
      if (response.ok) {
        console.log('Task added successfully');
        setTask('');
        fetchTasks();
      } else {
        console.error('Failed to add task:', response.statusText);
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Box sx={{ maxWidth: '100%', p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Task Manager
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField 
          fullWidth 
          label="Enter task" 
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <Button 
          variant="contained" 
          onClick={addTask}
          sx={{ minWidth: 120 }}
        >
          ADD TASK
        </Button>
      </Box>

      <Box sx={{ width: '100%' }}>
        {tasks.map((taskItem) => (
          <Card key={taskItem._id} sx={{ mb: 2, width: '100%' }}>
            <CardContent>
              <Typography variant="body1">
                {taskItem.task}
              </Typography>
            </CardContent>
          </Card>
        ))}
        {tasks.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No tasks yet. Add your first task!
          </Typography>
        )}
      </Box>
    </Box>
  )
}

export default App