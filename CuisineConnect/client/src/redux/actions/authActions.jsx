export const loginSuccess = (user) => ({
    type: 'LOGIN_SUCCESS',
    payload: user,
  });

  export const logout = () => {
    return {
      type: 'LOGOUT',
    };
  };
  
