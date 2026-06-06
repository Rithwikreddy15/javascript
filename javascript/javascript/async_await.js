class Meeting {

    greet(){
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Hello, welcome to the meeting!");
                resolve();
            }, 1000);
        });
    }

    treat(){
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Let's have some snacks and drinks.");
                resolve();
            }, 1000);
        });
    }

    discuss(){
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Let's discuss the agenda.");
                resolve();
            }, 10000);
        });
    }

    close(){
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Meeting closed. Thank you!");
                resolve();
            }, 20000);
        });
    }
}

