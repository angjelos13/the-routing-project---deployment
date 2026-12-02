import { createUserRef, updateUserRef, deleteUserRef, getUserRef, listAllUsersRef, createCategoryRef, updateCategoryRef, deleteCategoryRef, getCategoryRef, listCategoriesRef, createQuestionRef, updateQuestionRef, deleteQuestionRef, getQuestionRef, listQuestionsRef, createQuizSessionRef, updateQuizSessionRef, deleteQuizSessionRef, getQuizSessionRef, listMySessionsRef, createUserAnswerRef, updateUserAnswerRef, deleteUserAnswerRef, getUserAnswerRef, listUserAnswersRef, createBookmarkRef, deleteBookmarkRef, getBookmarkRef, listMyBookmarksRef } from '../../';
import { DataConnect, CallerSdkTypeEnum } from '@angular/fire/data-connect';
import { injectDataConnectQuery, injectDataConnectMutation } from '@tanstack-query-firebase/angular/data-connect';
import { inject, EnvironmentInjector } from '@angular/core';
export function injectCreateUser(args, injector) {
  return injectDataConnectMutation(createUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateUser(args, injector) {
  return injectDataConnectMutation(updateUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteUser(args, injector) {
  return injectDataConnectMutation(deleteUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetUser(options, injector) {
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

export function injectListAllUsers(options, injector) {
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

export function injectCreateCategory(args, injector) {
  return injectDataConnectMutation(createCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateCategory(args, injector) {
  return injectDataConnectMutation(updateCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteCategory(args, injector) {
  return injectDataConnectMutation(deleteCategoryRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetCategory(options, injector) {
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

export function injectListCategories(options, injector) {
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

export function injectCreateQuestion(args, injector) {
  return injectDataConnectMutation(createQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateQuestion(args, injector) {
  return injectDataConnectMutation(updateQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteQuestion(args, injector) {
  return injectDataConnectMutation(deleteQuestionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetQuestion(options, injector) {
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

export function injectListQuestions(options, injector) {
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

export function injectCreateQuizSession(args, injector) {
  return injectDataConnectMutation(createQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateQuizSession(args, injector) {
  return injectDataConnectMutation(updateQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteQuizSession(args, injector) {
  return injectDataConnectMutation(deleteQuizSessionRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetQuizSession(options, injector) {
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

export function injectListMySessions(options, injector) {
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

export function injectCreateUserAnswer(args, injector) {
  return injectDataConnectMutation(createUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateUserAnswer(args, injector) {
  return injectDataConnectMutation(updateUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteUserAnswer(args, injector) {
  return injectDataConnectMutation(deleteUserAnswerRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetUserAnswer(options, injector) {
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

export function injectListUserAnswers(options, injector) {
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

export function injectCreateBookmark(args, injector) {
  return injectDataConnectMutation(createBookmarkRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteBookmark(args, injector) {
  return injectDataConnectMutation(deleteBookmarkRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetBookmark(options, injector) {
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

export function injectListMyBookmarks(options, injector) {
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

