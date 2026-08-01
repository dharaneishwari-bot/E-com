import {useState} from "react"
function Signup() {
  const [username, setUsername] = useState('')
  const [email,setEmail] =useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  let senddetails=async()=>{
    await fetch('http://localhost:3000/reguster',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password, role })
      }
    )
    let finaldata=await response.json()
    alert(finaldata.message)
    localStorage.setItem('token',finaldata.token)
  }

  return (
    <section className="signup-card">
      <div className="signup-copy">
        <div className="hero-badge">Join the community</div>
        <h2>Create your account</h2>
        <p>Start your journey with a polished sign-up experience that keeps the details simple and clear.</p>
        <ul>
          <li>• Secure your profile in moments</li>
          <li>• Tailor your experience to your role</li>
          <li>• Stay connected to your favorite products</li>
        </ul>
      </div>

      <form className="signup-form" onSubmit={(e)=>{
        e.preventDefault();
        senddetails();
      }}>
        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" onchange= {(e)=>{setusername(e.target.value)}} placeholder="username" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="text" onchange= {(e)=>{setemail(e.target.value)}} placeholder="email" />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" type="text" onchange= {(e)=>{setpassword(e.target.value)}} placeholder="password" />
        </div>
        <div className="form-field">
          <label htmlFor="role">Role</label>
          <input id="role" type="text" onchange= {(e)=>{setrole(e.target.value)}} placeholder="role" />
        </div>
        <button className="primary-btn" type="submit">Register</button>
      </form>
    </section>
  )

}

export default Signup