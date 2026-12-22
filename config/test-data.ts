export const standardUser = 'standard_user';
export const password = 'secret_sauce';

export const loginFailures = [
  {
    title: 'Login fails for a locked-out user',
    username: 'locked_out_user',
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    title: 'Login fails with an empty username',
    username: '',
    expectedError: 'Epic sadface: Username is required',
  },
] as const;
