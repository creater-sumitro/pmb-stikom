function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      alt={person.name}
      width={size}
      height={size}
    />
  );
}
export default Avatar;