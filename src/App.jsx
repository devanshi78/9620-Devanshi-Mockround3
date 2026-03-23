import React, { useEffect, useState } from 'react'
import axios from 'axios';

const App = () => {

  const [list, setList] = useState([]);
  const [user, setUser] = useState({});
  const [error, setError] = useState({})
  const [search, setSearch] = useState("");

  const validation = () => {
    let error = {};

    if (!user.image) error.image = 'Please Enter Your Profile Image URL.';
    if (!user.username) error.username = 'Please Enter Your Name.';
    if (!user.email) error.email = 'Please Enter Your Email';
    if (!user.phone) error.phone = 'Please Enter Your Phone No.';

    setError(error);
    return Object.keys(error).length == 0;
  } 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validation()) return;
    if (user.id) {
      await updateUser(user);
    } else {
      await createUser(user);
    }
    getAllUser()
    setUser({});
  }

  const createUser = async (user) => {
    try {
      await axios.post('http://localhost:3000/user', user);
      console.log('User Created.');
      getAllUser();
    } catch (error) {
      console.log(error.message);
    }
  }

  const getAllUser = async () => {
    try {
      let res = await axios.get('http://localhost:3000/user');
      setList(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/user/${id}`);
      getAllUser();
    } catch (error) {
      console.log(error.message);
    }
  }

  const handleEdit = (id) => {
    let data = list.find(item => item.id == id);
    setUser(data);
  }

  const updateUser = async (user) => {
    try {
      let res = await axios.patch(`http://localhost:3000/user/${user.id}`, user);
      console.log(`${res.data.username} Updated Successfully.`);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    getAllUser();
  }, [])

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <form className="d-flex" role="search">
              <input className="form-control me-2" type="text" placeholder="Search" aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-6">
            <form action="" method="post" onSubmit={handleSubmit}>
              <div className='mb-3'>
                <label htmlFor="username" className='form-label'>Enter Name :</label>
                <input type="text" className='form-control' onChange={handleChange} name="username" value={user.username || ""} id="name" placeholder='Enter Your Name' />
                <span className="text-danger">{error.username || ""}</span>
              </div>
              <div className='mb-3'>
                <label htmlFor="email" className='form-label'>Enter Email :</label>
                <input type="email" className='form-control' onChange={handleChange} name="email" value={user.email || ""} id="email" placeholder='Enter Email' />
                <span className="text-danger">{error.email || ""}</span>
              </div>
              <div className='mb-3'>
                <label htmlFor="phone" className='form-label'>Enter Phone No :</label>
                <input type="tel" className='form-control' onChange={handleChange} name="phone" value={user.phone || ""} id="phone" placeholder='00000-00000' />
                <span className="text-danger">{error.phone || ""}</span>
              </div>
              <div className='mb-3'>
                <label htmlFor="image" className='form-label'>Enter Profile Image :</label>
                <input type="text" className='form-control' onChange={handleChange} name="image" value={user.image || ""} id="image" placeholder='Enter URL here :' />
                <span className="text-danger">{error.image || ""}</span>
              </div>
              <button type="submit" className='btn btn-primary'>Add</button>
            </form>
          </div>
        </div>
        <div className="row justify-content-center mt-5">
          <div className="col-md-10">
            <table className='table table-bordered table-striped table-hover'>
              <thead>
                <tr className='text-center align-middle table-dark'>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  list
                    .filter(item =>
                      item.username.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((item, index) => {
                        return (
                          <tr key={item.id} className='text-center align-middle'>
                            <td>{index + 1}</td>
                            <td>
                              <img src={item.image} alt={item.username} width="100px" height="100px"/>
                            </td>
                            <td>{item.username}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                            <td>
                              <button type='button' className='btn btn-danger me-2' onClick={() => handleDelete(item.id)}>Delete</button>
                              <button type='button' className='btn btn-success' onClick={() => handleEdit(item.id)}>Update</button>
                            </td>
                          </tr>
                        )
                      })
                    }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
