//data return
export const mapStateToProps = (state) => {
    let store = state.userReducer;
    return {
        user: store.user,
        isSurvey: store.isSurvey,
        accessToken:store.accessToken
    }
};
//data set
export const mapDispatchToProps = (dispatch) => {
    return {
        updateRedux: (obj) => {
            dispatch({ type: 'update_redux', payload: obj })
        },
    }
}

