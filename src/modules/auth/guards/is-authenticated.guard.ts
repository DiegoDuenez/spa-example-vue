const isAuthenticatedGuard = (to, from, next) => {
  const userId = localStorage.getItem('userId');

  localStorage.setItem('lastPath', to.path);
  if (!userId) {
    return next({
      name: 'login',
    });
  }

  return next();
};

export default isAuthenticatedGuard;
