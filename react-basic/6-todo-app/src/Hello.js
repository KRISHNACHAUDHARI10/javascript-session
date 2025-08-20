function Hello(props) {
  const users = props.users;
  return (
    <div>
      {users.map((user) => {
        return (
          <div key={user.name}>
            <p>
              Name: <span>{user.name}</span>
            </p>
            <p>
              Age: <span>{user.age}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
export default Hello;
