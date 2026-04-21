import Avatar from "../component/avatar";
function Profile() {
  return (
    <div>
      <Avatar size={100} person={{ name: 'Katsuko Saruhashi' }} />
      <Avatar
        size={80}
        person={{
          name: 'Aklilu Lemma'
        }}
      />
      <Avatar
        size={50}
        person={{
          name: 'Lin Lanying'
        }}
      />
    </div>
  );
}
export default Profile;