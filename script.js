let main1 = document.querySelector(".main1")

bgImages1 = [
    'https://plus.unsplash.com/premium_photo-1674669321706-83896f82da44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdGhpbmclMjBtb2RlbCUyMG1hbnxlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
    'https://images.unsplash.com/photo-1507297448044-a99b358cd06e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGNsb3RoaW5nJTIwbW9kZWx8ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600',
    'https://plus.unsplash.com/premium_photo-1727967292443-92580665bff5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fGNsb3RoaW5nJTIwbW9kZWx8ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600',
    'https://hmgroup.com/wp-content/uploads/2024/08/1000A-PR-Landscape-A4-sRGB-72ppi-240604-5-e1724944806163.jpg',
    'https://yaffa-cdn.s3.amazonaws.com/yaffadsp/images/dmImage/StandardImage/2020-studio-pr-campaign-landscape-a4-srgb-300ppi-2.jpg',
    'https://images.unsplash.com/flagged/photo-1570733117311-d990c3816c47?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZmFzaGlvbnxlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
    'https://images.unsplash.com/photo-1612731486606-2614b4d74921?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZhc2hpb258ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600',
    'https://images.unsplash.com/photo-1519748771451-a94c596fad67?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZhc2hpb258ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600',
    'https://images.unsplash.com/photo-1538329972958-465d6d2144ed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZhc2hpb258ZW58MHwwfDB8fHww&auto=format&fit=crop&q=60&w=600',
    'https://plus.unsplash.com/premium_photo-1695575593603-1f42ca27bb6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZmFzaGlvbnxlbnwwfDB8MHx8fDA%3D',
    'https://plus.unsplash.com/premium_photo-1708110921381-5da0d7eb2e0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGZhc2hpb258ZW58MHwwfDB8fHww'
]



let currentIndex = 0

function changeIndex(){
    currentIndex = (currentIndex+1)%bgImages1.length;
    main1.style.backgroundImage = `url(${bgImages1[currentIndex]})`

}

main1.style.backgroundImage = `url(${bgImages1[currentIndex]})`
setInterval(changeIndex, 2500)


