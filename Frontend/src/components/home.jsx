import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

// import './App.css'

function Home() {
  const [turn, setTurn] = useState('X')
  const [board, setBoard] = useState([
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ])
  const [winner, setWinner] = useState(null)
  const [gameOver, setGameOver] = useState(false)
  const [draw, setDraw] = useState(false)
  const [winningCell, setWinningCell] = useState([])

  const containingCell = (cell, winningCell)=>{
    return winningCell.some(c => c[0] == cell[0] && c[1] == cell[1])
  }

  const checkWin = (board) => {
    // Possible wins when these are same:
    const wins = [
      [[0,0], [1,0], [2,0]],
      [[0,1], [1,1], [2,1]],
      [[0,2], [1,2], [2,2]],
      [[0,0], [0,1], [0,2]],
      [[1,0], [1,1], [1,2]],
      [[2,0], [2,1], [2,2]],
      [[0,0], [1,1], [2,2]],
      [[0,2], [1,1], [2,0]]
    ]
    for(let i=0;i<wins.length;i++)
      {
      if(board[wins[i][0][0]][wins[i][0][1]] != ''){
        if (board[wins[i][0][0]][wins[i][0][1]] === board[wins[i][1][0]][wins[i][1][1]] && board[wins [i][1][0]][wins[i][1][1]] === board[wins[i][2][0]][wins[i][2][1]]){
          setWinningCell(wins[i])
          return board[wins[i][0][0]][wins[i][0][1]]
        }
      }
    }
    return null
  }

  const checkDraw = (board)=>{
    for(let i=0;i<3;i++){
      for(let j=0;j<3;j++){
        if(board[i][j] === ''){
          return false
        }
      }
    }
    return true
  }

  const reset = ()=>{
    setBoard(
      [ 
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
      ]
    );
    setWinner(null);
    setGameOver(false);
    setDraw(false);
    setTurn('X');
    setWinningCell([])
  }


  const handleClick = (e, i, j)=>{
    if(e.target.innerText === '' && !gameOver){
      // e.target.innerText = turn
      const updatedBoard = board.map((row, rowIdx) =>
        row.map((cell, colIdx) =>
          rowIdx == i && colIdx == j ? turn : cell
      ))
      setBoard(updatedBoard)
      setTurn(turn === 'X' ? 'O' : 'X')
      const isWinner = checkWin(updatedBoard)
      if(isWinner){
        // setTimeout(() => {
        //   alert(`Player ${isWinner} wins!`)
        // }, 10);
        setWinner(isWinner)
        setGameOver(true)
        return;
      }
      if(checkDraw(updatedBoard)){
        // setTimeout(() => {
        //   alert('It\'s a draw!')
        //   }, 10);
          setGameOver(true)
          return;
        }
    }
  }
  
  return (
    <>
      {/* <h1 className='text-red-800 text-center font'>This is Tic Tac Toe</h1> */}
      {!gameOver && <h1 className='text-pink-400 text-center mt-16 font-bold text-3xl'>There is '{turn}' Turn</h1>}
      {gameOver && !winner && <h1 className='text-red-400 text-center mt-16 font-bold text-3xl'>Game Over</h1>}
      {winner && <h1 className='text-green-400 text-center mt-16 font-bold text-3xl'>{winner} Won</h1>}
      <div className='flex justify-center mt-2'>
        <button onClick={reset} className='border border-black p-1 rounded-lg'>Reset</button>
      </div>
      <div className='flex justify-center mt-20'>
        <div className='border-black bg-slate-600 mb-10'>
          <div className='grid grid-cols-3 gap-2 h-full'>
            <div className={`flex cursor-pointer ${containingCell([0,0], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 0, 0)}>{board[0][0]}</div>
            <div className={`flex cursor-pointer ${containingCell([0,1], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 0, 1)}>{board[0][1]}</div>
            <div className={`flex cursor-pointer ${containingCell([0,2], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 0, 2)}>{board[0][2]}</div>
            <div className={`flex cursor-pointer ${containingCell([1,0], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 1, 0)}>{board[1][0]}</div>
            <div className={`flex cursor-pointer ${containingCell([1,1], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 1, 1)}>{board[1][1]}</div>
            <div className={`flex cursor-pointer ${containingCell([1,2], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 1, 2)}>{board[1][2]}</div>
            <div className={`flex cursor-pointer ${containingCell([2,0], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 2, 0)}>{board[2][0]}</div>
            <div className={`flex cursor-pointer ${containingCell([2,1], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 2, 1)}>{board[2][1]}</div>
            <div className={`flex cursor-pointer ${containingCell([2,2], winningCell) ? "bg-green-300" : "bg-white"} h-20 sm:h-20 md:h-40 lg:h-48 xl:h-56 w-20 sm:w-20 md:w-40 lg:w-48 xl:w-56 justify-center items-center text-6xl`} onClick={(e)=>handleClick(e, 2, 2)}>{board[2][2]}</div>
          </div>
        </div>
      </div>
      {/* <iframe src="https://www.google.com/maps/place/Bhagwan+Parshuram+Institute+of+Technology/@28.7366482,77.1097591,17z/data=!3m1!4b1!4m6!3m5!1s0x390d013045aab491:0xb6a504893549c54f!8m2!3d28.7366482!4d77.112334!16s%2Fm%2F06zmzs2?entry=ttu&g_ep=EgoyMDI1MDcxMy4wIKXMDSoASAFQAw%3D%3D"
      allowFullScreen="" loading='lazy' referrerPolicy='no-referrer-when-downgrade'></iframe> */}

      {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.4275812410624!2d77.10975907568557!3d28.736648175608025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d013045aab491%3A0xb6a504893549c54f!2sBhagwan%20Parshuram%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1752566505554!5m2!1sen!2sin"  */}
      {/* width="100%" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
    </>
  )
}

export default Home
