const LoginForm = ()=>{

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center align-item-center'>
          <div className='col-5'>
              <div className='card p-4'>
              <h4>Login Here</h4>
              <form>
                  <div className='form-group'>
                      <input type="email" className="form-control" id="email" aria-describedby="emailHelp" placeholder="Enter email"></input>
                  </div>

                  <div className='form-group mt-3'>
                      <input type="password" className="form-control" id="password" placeholder="Enter password"></input>
                  </div>
                  <button type="submit" className=" mt-4 w-100 btn btn-primary">Submit</button>
              </form>
          </div>
          </div>
      </div>
    </div>
  )
}

export default LoginForm
