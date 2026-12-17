import { useParams } from "react-router-dom";

function Profile() {
  const { username } = useParams();

  return <main><h1>Profile: {username}</h1></main>;
}

export default Profile;