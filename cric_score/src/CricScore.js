import React from 'react';
import { useState } from 'react';
import './cric.css';

  const Cric_score = () => {
  const [teamName,setTeamName] = useState('');
  const [isNameSet,setIsNameSet] = useState(false);



  const [innings,setInnings] = useState(1);

  const initialScore = {runs: 0, wickets: 0 ,balls: 0};

  const [firstInnings,setFirstInnings] = useState({...initialScore});
  const [secondInnings,setSecondInnings] = useState({...initialScore});


 const isFirstInningsOver = firstInnings.wickets === 10 ||  firstInnings.balls === 6;
 const isSecondInningsOver = secondInnings.wickets === 10 ||  secondInnings.balls === 6;




  const currentScore = innings === 1 ? firstInnings : secondInnings;

  const handleSetTeamName=()=>{
    if(teamName.trim()!== ''){
      setIsNameSet(true);
    }
  }

  const updateScore =(newScore) =>{
    innings === 1 ? setFirstInnings(newScore) : setSecondInnings(newScore)
  };

  const addRun =(run)=>{
     if(!isNameSet || isMatchOver()) return;
     const updated = {...currentScore, runs: currentScore.runs +run};
     updateBalls(updated);
  };

  const wide = (run)=>{
     if(!isNameSet || isMatchOver()) return;
     const updated = {...currentScore, runs: currentScore.runs +run};
     updateScore(updated);
  }; 
  const addWicket = () => {
    if (!isNameSet || isMatchOver()) return;
    if (currentScore.wickets < 10) {
      const updated = { ...currentScore, wickets: currentScore.wickets + 1 };
      updateBalls(updated);
    }
  };
  const updateBalls = (updated)=>{
    if(updated.balls<6){
      updated.balls +=1;
      updateScore(updated);
    }
  };
  const getOvers = (balls) =>{
    const overs = Math.floor(balls/6);
    const remainningBalls = balls%6;
    return `${overs}.${remainningBalls}`;
  }

   const isMatchOver = ()=>{
    return innings ===2 && isSecondInningsOver;
   };

   const switchInnings = ()=>{
    if(innings ===  1 &&  isFirstInningsOver){
      setInnings(2);
    }
   };

   const resetGame = () =>{
    setTeamName(' ');
    setIsNameSet(false);
    setInnings(1);
    setFirstInnings({...initialScore});
    setSecondInnings({...initialScore});
   };
  
  
  
    return (
    <>
    <div className='container'>
    <h1>Cricket Score Calculator</h1>
    
   {!isNameSet ? (
    <div>
    <input type="text" placeholder='Enter Team Name' value={teamName}
      onChange={(e)=>setTeamName(e.target.value)}
     />
     {/* <input type="number" placeholder="Enter Total Overs" value={totalOvers} onChange={(e)=>setTotalOvers(e.target.value)} /> */}
     <button onClick={handleSetTeamName}> Start Match </button>
     </div>
      ) :(
        <h2>{teamName} - {innings ===1 ? '1st innings' : '2nd innings'}</h2>
      ) }
      

     <div>
    
      <h2>Score: {currentScore.runs}/{currentScore.wickets}</h2>

      <p>Overs: {getOvers(currentScore.balls)}</p>
      {innings === 2 && (
        <p>Target: {firstInnings.runs + 1}</p>
      )}
     </div>

     {!isMatchOver() && (
      <div>
        <button className='btn' onClick={()=> addRun(0) }> 0 </button>
        <button className='btn' onClick={()=> addRun(1) }> 1 </button>
        <button className='btn' onClick={()=> addRun(2) }> 2 </button>
        <button className='btn' onClick={()=> addRun(3) }> 3 </button>
        <button className='btn' onClick={()=> addRun(4) }> 4 </button>
        <button className='btn' onClick={()=> addRun(6) }> 6 </button>
        <button className='btn' onClick={()=> wide(1) }> WD </button>
        <button className='btn' onClick={addWicket}> WIC </button>
      </div>
      
     )}

     {innings === 1 && isFirstInningsOver && (
      <button onClick={switchInnings}> Start Second Innings</button>
     )}

     {isMatchOver() && (
      <div>
        <h3>## Match Over</h3>
        <p>
          {secondInnings.runs > firstInnings.runs ?
          `${teamName} won by ${10 - secondInnings.wickets} Wicket(s)!`
          : secondInnings.runs === firstInnings.runs ? 'Match Tied' : 
          `${teamName} lost by ${firstInnings.runs - secondInnings.runs} runs`}
        </p>
      </div>
     )}
      <button onClick={resetGame}> Reset </button>
      </div>
    </>
    )
  }

     

export default Cric_score;