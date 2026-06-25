import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectCard from './comp/CardRP';
import { Button, Modal, Paper, TextField, Typography } from '@mui/material';

const api = "https://to-dos-api.softclub.tj/api/to-dos";
const imageBaseUrl = "https://to-dos-api.softclub.tj/images/";

export default function Blog() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);

  async function getTodos() {
    try {
      const response = await axios.get(api);
      setTodos(response.data.data);
    } catch (error) {
      console.log("GET ERROR:", error);
    }
  }

  async function deleteTodos(id) {
    try {
      await axios.delete(`${api}?id=${id}`);
      getTodos();
    } catch (error) {
      console.log("DELETE ERROR:", error);
    }
  }

  async function addTodos() {
    const formData = new FormData();
    formData.append("Images", image);
    formData.append("Name", name);
    formData.append("Description", description);

    try {
      await axios.post(api, formData);
      setOpenAdd(false);
      setName("");
      setDescription("");
      setImage(null);
      getTodos();
    } catch (error) {
      console.error("POST ERROR:", error);
    }
  }

  async function editTodos(e) {
    e.preventDefault();
    try {
      await axios.put(api, {
        name: name,
        description: description,
        id: editId
      });
      setName("");
      setDescription("");
      setEditId(null);
      setOpen(false);
      getTodos();
    } catch (error) {
      console.error("PUT ERROR:", error);
    }
  }

  const handleEditClick = (todo) => {
    setEditId(todo.id);
    setName(todo.name);
    setDescription(todo.description);
    setOpen(true);
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="bg-[#1a1a1a] min-h-screen p-10 pt-40">
      <div className="mb-8 flex items-center justify-between">
        <p className='text-white text-6xl'>Blog</p>
        <Button variant="contained" onClick={() => setOpenAdd(true)}>Add New Task</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
        {todos.map((todo) => (
          <ProjectCard 
            key={todo.id} 
            img={todo.images.length > 0 ? `${imageBaseUrl}${todo.images[0].imageName}` : ''} 
            name={todo.name} 
            description={todo.description}
            logic2={() => deleteTodos(todo.id)}
            logic1={() => handleEditClick(todo)}
          />
        ))}
      </div>

      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <Paper sx={{ p: 4, width: 400, m: 'auto', mt: 20, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h6">Add New Task</Typography>
          <TextField label="Name" onChange={(e) => setName(e.target.value)} fullWidth />
          <TextField label="Description" onChange={(e) => setDescription(e.target.value)} fullWidth multiline />
          <input type="file" onChange={(e) => setImage(e.target.files[0])} className='border-4 border-dotted border-blue-400 p-4 rouded-2xl' />
          <Button variant="contained" onClick={addTodos}>Add Task</Button>
        </Paper>
      </Modal>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Paper sx={{ p: 4, width: 400, m: 'auto', mt: 20, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Edit Task</Typography>
          <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required />
          <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} fullWidth multiline required />
          <Button size="large" variant="contained" onClick={editTodos} sx={{ borderRadius: 2 }}>Save Changes</Button>
        </Paper>
      </Modal>
    </div>
  );
}