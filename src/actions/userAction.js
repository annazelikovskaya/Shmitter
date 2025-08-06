export const CHANGE_AVATAR = 'CHANGE_AVATAR';
export const CHANGE_NAME = 'CHANGE_NAME';
export const ADD_FOLLOWERS = 'ADD_FOLLOWERS';
export const ADD_FOLLOWING = 'ADD_FOLLOWING';
export const DED_FOLLOWING = 'DED_FOLLOWING';
export const DED_FOLLOWERS = 'DED_FOLLOWERS';

export const changeAvatar = url => ({
    type: CHANGE_AVATAR,
    payload: url
});

export const changeName = name => ({
    type: CHANGE_NAME,
    payload: name
});

export const dedFollowers = { type: DED_FOLLOWERS };
export const dedFollowing = { type: DED_FOLLOWING };
export const addFollowers = { type: ADD_FOLLOWERS };
export const addFollowing = { type: ADD_FOLLOWING };