const { createUserRef, updateUserRef, deleteUserRef, getUserRef, listAllUsersRef, createCategoryRef, updateCategoryRef, deleteCategoryRef, getCategoryRef, listCategoriesRef, createQuestionRef, updateQuestionRef, deleteQuestionRef, getQuestionRef, listQuestionsRef, createQuizSessionRef, updateQuizSessionRef, deleteQuizSessionRef, getQuizSessionRef, listMySessionsRef, createUserAnswerRef, updateUserAnswerRef, deleteUserAnswerRef, getUserAnswerRef, listUserAnswersRef, createBookmarkRef, deleteBookmarkRef, getBookmarkRef, listMyBookmarksRef } = require('../');
const { DataConnect, CallerSdkTypeEnum } = require('@angular/fire/data-connect');
const { injectDataConnectQuery, injectDataConnectMutation } = require('@tanstack-query-firebase/angular/data-connect');
const { inject, EnvironmentInjector } = require('@angular/core');

exports.injectCreateUser = function injectCreateUser(args, injector) {
  return injectDataConnectMutation(createUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateUser = function injectUpdateUser(args, injector) {
  return injectDataConnectMutation(updateUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteUser = function injectDeleteUser(args, injector) {
  return injectDataConnectMutation(deleteUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetUser = function injectGetUser(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getUserRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListAllUsers = function injectListAllUsers(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listAllUsersRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateCategory = function injectCreateCategory(args, injector) {
  return injectDataConnectMutation(createCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateCategory = function injectUpdateCategory(args, injector) {
  return injectDataConnectMutation(updateCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteCategory = function injectDeleteCategory(args, injector) {
  return injectDataConnectMutation(deleteCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetCategory = function injectGetCategory(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getCategoryRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListCategories = function injectListCategories(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listCategoriesRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateQuestion = function injectCreateQuestion(args, injector) {
  return injectDataConnectMutation(createQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateQuestion = function injectUpdateQuestion(args, injector) {
  return injectDataConnectMutation(updateQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteQuestion = function injectDeleteQuestion(args, injector) {
  return injectDataConnectMutation(deleteQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetQuestion = function injectGetQuestion(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getQuestionRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListQuestions = function injectListQuestions(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listQuestionsRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateQuizSession = function injectCreateQuizSession(args, injector) {
  return injectDataConnectMutation(createQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateQuizSession = function injectUpdateQuizSession(args, injector) {
  return injectDataConnectMutation(updateQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteQuizSession = function injectDeleteQuizSession(args, injector) {
  return injectDataConnectMutation(deleteQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetQuizSession = function injectGetQuizSession(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getQuizSessionRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListMySessions = function injectListMySessions(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listMySessionsRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateUserAnswer = function injectCreateUserAnswer(args, injector) {
  return injectDataConnectMutation(createUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateUserAnswer = function injectUpdateUserAnswer(args, injector) {
  return injectDataConnectMutation(updateUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteUserAnswer = function injectDeleteUserAnswer(args, injector) {
  return injectDataConnectMutation(deleteUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetUserAnswer = function injectGetUserAnswer(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getUserAnswerRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListUserAnswers = function injectListUserAnswers(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listUserAnswersRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateBookmark = function injectCreateBookmark(args, injector) {
  return injectDataConnectMutation(createBookmarkRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteBookmark = function injectDeleteBookmark(args, injector) {
  return injectDataConnectMutation(deleteBookmarkRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetBookmark = function injectGetBookmark(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getBookmarkRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListMyBookmarks = function injectListMyBookmarks(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listMyBookmarksRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

