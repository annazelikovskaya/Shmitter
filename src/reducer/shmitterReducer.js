import {
    ADD_FOLLOWERS,
    ADD_FOLLOWING,
    CHANGE_AVATAR,
    CHANGE_NAME,
    DED_FOLLOWERS,
    DED_FOLLOWING
} from "../actions/userAction.js";

/*typeof State = {
    user: {
        name: string,
        avatar: string
    },
    stats: {
        followers: number,
        following: number
    }
}*/

export const shmitterReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, user: {...state.user, avatar: action.payload || state.user.avatar}};
        case CHANGE_NAME:
            return {...state, user: {...state.user, name: action.payload || state.user.name}};
        case DED_FOLLOWERS:
            return {...state, stats: {...state.stats, followers: state.stats.followers > 0 ? state.stats.followers - 1 : state.stats.followers}}
        case DED_FOLLOWING:
            return {...state, stats: {...state.stats, following: state.stats.following > 0 ? state.stats.following - 1 : state.stats.following}}
        case ADD_FOLLOWERS:
            return {...state, stats: {...state.stats, followers: state.stats.followers + 1}}
        case ADD_FOLLOWING:
            return {...state, stats: {...state.stats, following: state.stats.following + 1}}
        default:
            return state;
    }

}