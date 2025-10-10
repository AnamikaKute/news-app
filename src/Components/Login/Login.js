import './Login.css'
function Login() {
    return (
        <div className='mainSectionOfLogin'>
            <div className='outerboxOfLoginPage'>
            <div className='titleOfNews'>THE HINDU</div>
            <div className='loginToAccount'>Login to your account </div>
            <div className='signUp'>Don't have an account ? Sign up</div>
            <div className='continueWith'>Continue with  </div>
            <div className='divider'>
                <div className='dividerOfLoginPage'>  <hr /></div>
                <div className='orText'>Or</div>
                <div className='dividerOfLoginPage'><hr /></div>

            </div>
            <div><input type='text' className='inputField' placeholder='Email ' /></div>
            <div><button className='loginButton'>Login</button></div>
            <div className='textAboutLoginPage'>If you have an account with The Hindu Businessline,
                The Hindu e-Paper, Frontline, or Sportstar.
                You can use the same account to login here.</div>
                </div>
        </div>


    )

}
export default Login;