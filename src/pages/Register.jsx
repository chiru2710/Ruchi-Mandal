export default function Register() {
  const submit = async (e) => {
    e.preventDefault()

    const data = {
      username: e.target.username.value,
      email: e.target.email.value,
      password: e.target.password.value
    }

    const res = await fetch("http://127.0.0.1:8000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })

    const result = await res.json()
    alert(result.message)
    window.location.href = "/login"
  }

  return (
    <div className="form-section">
      <h2>Create Account</h2>
      <form onSubmit={submit}>
        <input name="username" className="input" placeholder="Username" required />
        <input name="email" className="input" placeholder="Email" required />
        <input name="password" className="input" type="password" placeholder="Password" required />
        <button className="submit-btn">Register</button>
      </form>
    </div>
  )
}
