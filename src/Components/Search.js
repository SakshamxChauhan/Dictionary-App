import React, { useState } from 'react'

const Search = () => {

    const [search, setsearch] = useState();

    const [Data, setData] = useState();

    const handelinput = (e) =>{
        // console.log(e.target.value);
        setsearch(e.target.value)
        
    }
    
    const myFun = async() =>{
        const get = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${search}`);
        // console.log(get)
        const jsondata = await get.json();
        console.log(jsondata);
        setData(jsondata[0])
    }

  return (
    <div className='app'>
      <h1>Dictionary App</h1>
      <div className='container'>
        <div className='searchbar'>
            <input type="text" placeholder='Search Words' onChange={handelinput}/>
            <button onClick={myFun}>Search</button>
        </div>
        <div className='data'>
            {
                Data ? 
                <div className='data'>
                    <h2>Word : {Data.word}</h2>
                    <h3>Part Of Speech : {Data.meanings[0].partOfSpeech}</h3>
                    <h3>Definition : {Data.meanings[0].definitions[0].definition}</h3>
                    <h3>Synonyms : {Data.meanings[0].synonyms[0]}</h3>
                    <h3>Antonyms : {Data.meanings[0].antonyms[0]}</h3>
                    <button onClick={()=>window.open(Data.sourceUrls[0],"_blank")}>Read More</button>
                </div>
                : ""
            }
        </div>

      </div>
    </div>
  )
}

export default Search
