async function  word() 
{
    //window.alert("hii");
    let res = document.getElementById('search').value;

    let url =`https://api.dictionaryapi.dev/api/v2/entries/en/${res}`;
    res = await fetch(url);
    data =  await res.json();
    console.log(data);
    var mean =data[0]['meanings'][0]['definitions'][0]['definition'];
    document.getElementById('res').innerHTML = mean;
}

