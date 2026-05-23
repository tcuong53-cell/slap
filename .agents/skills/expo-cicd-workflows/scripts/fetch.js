import axios from 'axios';

export const fetchFile = async (url, options) => {
  try {
    const response = await axios.get(url, options);
    return response.data;
  } catch (error) {
    console.error('Error fetching file:', error);
    throw new Error('Failed to fetch file');
  }
};