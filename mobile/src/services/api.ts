import axios from 'axios';

const API_URL = 'http://192.168.18.67:3000'; // 

export const getCapacity = async () => {
  const res = await axios.get(`${API_URL}/gyms/1/capacity`); 
  return res.data;
};

export const bookSlot = async () => {
  const res = await axios.post(`${API_URL}/gyms/1/book`);
  return res.data;
};