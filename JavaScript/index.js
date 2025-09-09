// Fetch, load and Category 

    //Collect Category Button Data using Api
    const loadUser =async() => {
        fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then(res => res.json())
        .then(data => displayUser(data.categories))
    }

    //Remove active class
    const removeActiveClass = () => {
        const buttons = document.getElementsByClassName('category-btn')
        for (btn of buttons){
            btn.classList.remove('active')
        }
        
    }

    //Video Details Function 
    const loadDetails = async (videoId) => {
        console.log(videoId)
        const uri = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
        const res = await fetch(uri)
        const data = await res.json()
        displayDetails(data.video)
    }

    const displayDetails = (video) => {
        console.log(video)
        const detailsContainer = document.getElementById("modal_content")

        // Way one to show modal
        // document.getElementById("show_modal").click()

        // Way two to show modal
        document.getElementById("customModel").showModal()
        detailsContainer.innerHTML = `
            <img src="${video.thumbnail}" />
            <p> ${video.description} </p>
        `


    }
    //Collect Category Button Data using Api

    // Function for Category Button Display
    const loadCategoryVideos = (id) => {
        fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then(res => res.json())
        .then(data => {
            removeActiveClass()
            const activeBtn = document.getElementById(`btn-${id}`)
            activeBtn.classList.add("active")
            displayVideo(data.category)
        })
        .catch(err => console.log(err))
    }
    const displayUser =(category)=>{

        //Get section container
        const categorySection = document.getElementById('category')
        //Get section container

        //For Loop to get single button
        for (c of category){

            // Creating Button Element and adding button classlist
            const buttonContainer = document.createElement('div')
            buttonContainer.innerHTML = 
            `
                <button id="btn-${c.category_id}" class="btn category-btn" onClick="loadCategoryVideos(${c.category_id})"> 
                    ${c.category}
                </button>
            `
            
            categorySection.appendChild(buttonContainer)
            //Adding category name in btn and adding button in section container
        }
        //For Loop to get single button
    }

   
    // Function for Category Button Display

//_________________________________________________________________________________________//




// Function for video Display
    // Function for Loading Video from API
    const loadVideo =() => {
        fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
            .then(res => res.json())
            .then(data => displayVideo(data.videos))
            .catch(err => console.log(err))
    }
    

    const displayVideo = (video) =>{
        const videoContainer = document.getElementById('videos')
        videoContainer.innerHTML =""

        if (video.length == 0){
            videoContainer.classList.remove('grid')
            videoContainer.innerHTML=`
                <div class="flex flex-col gap-5 justify-center items-center w-full h-[500px]">
                    <image src="assets/icon.png" alt="icon" />
                    <h1 class="text-xl font-bold "> Sorry!</h1>
                </div>
            `
        }else {
            videoContainer.classList.add('grid')
        }

        //function for get hour and minute ago
        function getTime(time){
            const hour = parseInt( time/3600)
            const minute = parseInt( time % 3600 / 60)

             return `${hour} Hour, ${minute} Minute ago`
        }
        //function for get hour and minute ago

        for(v of video){
            const card = document.createElement('div')
            card.classList = "card card-compact"
            card.innerHTML = `
                <figure class="h-[200px] relative">
                    <img class="h-full w-full object-cover" src="${v.thumbnail}" alt="Shoes" />
                        ${
                            v.others.posted_date?.length == 0 
                            ? "" 
                            : 
                            `<span class="absolute right-2 bottom-2 text-white bg-[#000000] rounded p-1 text-xs"> ${getTime(v.others.posted_date)}</span>` 
                        }
                    
                </figure>

                <div class="px-0 py-2 flex gap-2">
                    <div> 
                        <img class="h-10 w-10 rounded-full object-cover" src="${v.authors[0].profile_picture}" alt="Shoes" />
                    </div>

                    <div> 
                        <h2 class="font-bold"> ${v.title} </h2>
                        <div class="flex items-center gap-1"> 
                            <p class="text-gray-600 text-sm"> ${v.authors[0].profile_name} </p>
                           ${v.authors[0].verified ? `<img class="w-4" src="https://img.icons8.com/?size=100&id=2sZ0sdlG9kWP&format=png&color=000000" alt="" />`:''}
                        </div>
                        <div> 
                            <p class="text-gray-600 text-sm"> ${v.others.views}</p>
                            <p class="py-2"> <button onClick= "loadDetails('${v.video_id}')" class="btn btn-sm"> Details</button> </p>
                        </div>
                    </div>
                </div>
            `

            videoContainer.append(card)
        }
    }

loadUser()
loadVideo()
