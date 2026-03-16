const Login = () => {
  return (
    <div className="login">
      <h2>Login</h2>
      <form className="login-form">
        <input type="email" placeholder="Email" className="input-field" /><br />
        <input type="password" placeholder="Password" className="input-field" /><br />
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
};

export default Login;