const axios = require('axios');
const jwt = require('jsonwebtoken');

async function test() {
  try {
    const token = jwt.sign({ userId: '69f865eb1a3ca13bd8f971a5', role: 'Admin' }, 'innorik');
    
    const usersRes = await axios.get('http://localhost:6060/users', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Users API works, got:", usersRes.data.length, "users");
  } catch (e) {
    console.error("Users API failed:", e.response ? e.response.data : e.message);
  }
}
test();
