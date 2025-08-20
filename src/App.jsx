import { useState, useEffect } from 'react';

function MyButton() {
  return (
    <button>
      I'm a button
    </button>
  );
}

export default function MyApp() {
  const [users, setUsers] = useState(null);
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q=Nellore&appid=add514349fe5b237094bad2363d26cc5&units=metric');
      const data = await response.json();
      setUsers(data);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Welcome to my app</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        users && (
          <div>
            <h2>Weather in {users.name}</h2>
            <p>Temperature: {users.main.temp}°C</p>
            <p>Description: {users.weather[0].description}</p>
          </div>
        )
      )}
      <MyButton />
    </div>
  );
}
