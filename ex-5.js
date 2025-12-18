// Exercise #5
let getJohnProfile = () => {
  return new Promise(function (_, reject) {
    setTimeout(
      () =>
        reject({
          errorCode: 500,
          message: "👿 Failed to request data from server",
        }),
      2000
    );
  });
};
// Start coding here
let getJohnError = async () => {
  try {
    const error = await getJohnProfile();
    console.log(error);
  } catch (error) {
    console.log(error);
  }
};

getJohnError();
