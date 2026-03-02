import { TwitterFollowCard } from "./TwitterFollowCard";
import './App.css'


const users = [
  {
    userName: "midudev",
    name: "Miguel Angel",
    IsFolowwing: true
  },
  {
    userName : "pheralb",
    name : "Pablo Hernandez",
    IsFolowwing : false
  },
  {
    userName : "kikobeats",
    name : "Kiko Beats",
    IsFolowwing : false
  },
    {
    userName : "TMChein",
    name : "Tomas",
    IsFolowwing : true
  },
];


export function App () {
  // const format = (userName) => `@${userName}`

  return (
    <section className="App">
      {
        users.map(({userName, name, IsFolowwing}) => (
          <TwitterFollowCard 
          key={userName}
          userName={userName}
          initialIsFolowwing={IsFolowwing}>
            {name}
          </TwitterFollowCard>
        ))
      }
    </section>
  )
}