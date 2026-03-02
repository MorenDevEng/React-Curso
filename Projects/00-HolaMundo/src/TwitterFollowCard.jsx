import { useState } from "react";

export function TwitterFollowCard ({ userName, name, initialIsFolowwing}) {
  
  const [isFollowing, setIsFollowing] = useState(initialIsFolowwing);

  const textFollowing = isFollowing ? 'Siguiendo' : 'Seguir';
  const buttonClassName = isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button' ;

  const handlerClick = () => {
    setIsFollowing(!isFollowing)
  };

  return (
    <article className="tw-followCard">
      <header className="tw-followCard-header">
        <img className="tw-followCard-avatar" 
        src={`https://unavatar.io/${userName}`} 
        alt={`El avatar de ${name}`} />
        <div>
          <strong className="tw-followCard-User">{name}</strong>
          <span className="tw-followCard-infoUser">@{userName}</span>
        </div>
      </header>

      <aside>
        <button className={buttonClassName} onClick={handlerClick}>
          <span className="tw-followCard-text">{textFollowing}</span>
          <span className="tw-followCard-stopFollow">Dejar de seguir</span>
        </button>
      </aside>
  </article>
  )
}