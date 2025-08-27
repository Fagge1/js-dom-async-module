function fetchDataWithCallback(callback) {
    setTimeout(() => {
      try {
        callback("Data fetched");
      } catch (err) {
        console.error("Error:", err.message);
      }
    }, 2000);
  }

  fetchDataWithCallback((message) => {
    console.log(message);
  });
  

  