const VerifyLoginForm = ()=>{

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center align-item-center'>
          <div className='col-5'>
              <div className='card p-4'>
              <h4>Provide your OTP</h4>
              <form>
                  <div className='form-group'>
                      <input type="text" className="form-control" id="email" placeholder="Enter your otp"></input>
                  </div>
                  <button type="submit" className=" mt-4 w-100 btn btn-primary">Submit</button>
              </form>
          </div>
          </div>
      </div>
    </div>
  )
}

export default VerifyLoginForm
