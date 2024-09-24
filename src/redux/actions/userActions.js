//data return
export const mapStateToProps = (state) => {
    let store = state.userReducer;
    return {
        user: store.user,
        isSurvey: store.isSurvey,
        auth0Tokeninfo:store.auth0Tokeninfo,
        coustomerSetting: store.coustomerSetting,
        auth0User:auth0User,
        dominUrl:store.dominUrl
        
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

