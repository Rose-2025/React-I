function ProfileCard ({name,age,image})  {
    return (
        <div   
           style={{
            padding:"20px",
            border:"1px solid black",
            margin:"10px",
            borderRadius:"10px"

           }}
           >
              <img
                 src={image}
                 alt={name}
                 style={{width:"100%", borderRadius:"10px"}}
                 /> 

                 <h3>{name}</h3>
                 <p>age:{age}</p>
           </div>

        );  
          
}
    export default ProfileCard;