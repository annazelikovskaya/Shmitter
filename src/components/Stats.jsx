import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {addFollowers, addFollowing, dedFollowers, dedFollowing} from "../actions/userAction.js";

const Stats = () => {
    const {followers, following} = useSelector(state => state.stats);
    const {name} = useSelector(state => state.user);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div style={{ cursor: 'default' }}
                     onClick={() => dispatch(addFollowers)}
                     onContextMenu={e => {
                         e.preventDefault();
                         dispatch(dedFollowers)
                     }}>
                    Followers: {followers}</div>
                <div style={{ cursor: 'default' }}
                     onClick={() => dispatch(addFollowing)}
                     onContextMenu={e => {
                         e.preventDefault();
                         dispatch(dedFollowing)}}>Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;