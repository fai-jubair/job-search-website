const App2 = () => {
  const name = 'John';
  const x = 10;
  const y = 20;
  const names = ['brad', 'mary', 'john', 'alex'];
  const loggedIn = true;


  return (
    <>
      <div className='text-5xl'>App</div>
      {/* this is a comment
       and down is how to use a variable in JSX */}
      <p>Hello {name}</p>
      <p>
        The sum of {x} and {y} is {x + y}.
      </p>
      {/* loop through array */}
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
      { loggedIn ? <h1>Hello member</h1> : <h1>hello guest</h1>}
      { loggedIn && <h1>its true!!</h1>}
      { loggedIn || <h1>its false!!</h1>}
    </>

  );
};

export default App2;