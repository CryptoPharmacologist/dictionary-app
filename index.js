const wordinput=document.getElementById("wordinput");
const searchform=document.getElementById("searchform");
const statusmessage=document.getElementById("statusmessage");
const word=document.getElementById("word");
const definition=document.getElementById("definition");
const partofspeech=document.getElementById("partofspeech");
const example=document.getElementById("example");
const synonym=document.getElementById("synonym");
const antonym=document.getElementById("antonym");
function displayWord(data){
    const entry = data[0];

    word.textContent = entry.word;
    partofspeech.textContent = entry.meanings[0].partOfSpeech;
    definition.textContent = entry.meanings[0].definitions[0].definition;
    example.textContent = findExample(entry);

    // Collect synonyms and antonyms from every meaning, remove duplicates, then join
    const allSynonyms = [...new Set(entry.meanings.flatMap(meaning => meaning.synonyms))];
    synonym.textContent = allSynonyms.length > 0 ? allSynonyms.join(", ") : "None found";

    const allAntonyms = [...new Set(entry.meanings.flatMap(meaning => meaning.antonyms))];
    antonym.textContent = allAntonyms.length > 0 ? allAntonyms.join(", ") : "None found";
}


// Searches every meaning and definition for the first example
function findExample(entry) {
    for (const meaning of entry.meanings) {
        for (const def of meaning.definitions) {
            if (def.example) {
                return def.example;
            }
        }
    }
    return "No example available";
}


searchform.addEventListener("submit", async function(event){
    event.preventDefault();
    const input=wordinput.value.trim();
    if(input===''){
        statusmessage.textContent="Please enter a word";
        return;
    }
    const url=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(input)}`;
    statusmessage.textContent="Loading.....";
    try{
        const response=await fetch(url);
        if(!response.ok){
            throw new Error ("word not found");
        }
        const data=await response.json();
        displayWord(data);
        statusmessage.textContent=""

    }catch (error){
        statusmessage.textContent=error.message;
    }

});

