import { CreateUserData, UpdateUserData, DeleteUserData, GetUserData, ListAllUsersData, CreateCategoryData, UpdateCategoryData, DeleteCategoryData, GetCategoryData, ListCategoriesData, CreateQuestionData, UpdateQuestionData, DeleteQuestionData, GetQuestionData, ListQuestionsData, CreateQuizSessionData, UpdateQuizSessionData, DeleteQuizSessionData, GetQuizSessionData, ListMySessionsData, CreateUserAnswerData, UpdateUserAnswerData, DeleteUserAnswerData, GetUserAnswerData, ListUserAnswersData, CreateBookmarkData, DeleteBookmarkData, GetBookmarkData, ListMyBookmarksData } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise} from '@angular/fire/data-connect';
import { CreateQueryResult, CreateMutationResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions, CreateDataConnectMutationResult, DataConnectMutationOptionsUndefinedMutationFn } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

type CreateUserOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateUserData, FirebaseError, undefined>;
export function injectCreateUser(options?: CreateUserOptions, injector?: Injector): CreateDataConnectMutationResult<CreateUserData, undefined, >;

type UpdateUserOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateUserData, FirebaseError, undefined>;
export function injectUpdateUser(options?: UpdateUserOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateUserData, undefined, >;

type DeleteUserOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteUserData, FirebaseError, undefined>;
export function injectDeleteUser(options?: DeleteUserOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteUserData, undefined, >;

export type GetUserOptions = () => Omit<CreateDataConnectQueryOptions<GetUserData, undefined>, 'queryFn'>;
export function injectGetUser(options?: GetUserOptions, injector?: Injector): CreateDataConnectQueryResult<GetUserData, undefined>;

export type ListAllUsersOptions = () => Omit<CreateDataConnectQueryOptions<ListAllUsersData, undefined>, 'queryFn'>;
export function injectListAllUsers(options?: ListAllUsersOptions, injector?: Injector): CreateDataConnectQueryResult<ListAllUsersData, undefined>;

type CreateCategoryOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateCategoryData, FirebaseError, undefined>;
export function injectCreateCategory(options?: CreateCategoryOptions, injector?: Injector): CreateDataConnectMutationResult<CreateCategoryData, undefined, >;

type UpdateCategoryOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateCategoryData, FirebaseError, undefined>;
export function injectUpdateCategory(options?: UpdateCategoryOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateCategoryData, undefined, >;

type DeleteCategoryOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteCategoryData, FirebaseError, undefined>;
export function injectDeleteCategory(options?: DeleteCategoryOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteCategoryData, undefined, >;

export type GetCategoryOptions = () => Omit<CreateDataConnectQueryOptions<GetCategoryData, undefined>, 'queryFn'>;
export function injectGetCategory(options?: GetCategoryOptions, injector?: Injector): CreateDataConnectQueryResult<GetCategoryData, undefined>;

export type ListCategoriesOptions = () => Omit<CreateDataConnectQueryOptions<ListCategoriesData, undefined>, 'queryFn'>;
export function injectListCategories(options?: ListCategoriesOptions, injector?: Injector): CreateDataConnectQueryResult<ListCategoriesData, undefined>;

type CreateQuestionOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateQuestionData, FirebaseError, undefined>;
export function injectCreateQuestion(options?: CreateQuestionOptions, injector?: Injector): CreateDataConnectMutationResult<CreateQuestionData, undefined, >;

type UpdateQuestionOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateQuestionData, FirebaseError, undefined>;
export function injectUpdateQuestion(options?: UpdateQuestionOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateQuestionData, undefined, >;

type DeleteQuestionOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteQuestionData, FirebaseError, undefined>;
export function injectDeleteQuestion(options?: DeleteQuestionOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteQuestionData, undefined, >;

export type GetQuestionOptions = () => Omit<CreateDataConnectQueryOptions<GetQuestionData, undefined>, 'queryFn'>;
export function injectGetQuestion(options?: GetQuestionOptions, injector?: Injector): CreateDataConnectQueryResult<GetQuestionData, undefined>;

export type ListQuestionsOptions = () => Omit<CreateDataConnectQueryOptions<ListQuestionsData, undefined>, 'queryFn'>;
export function injectListQuestions(options?: ListQuestionsOptions, injector?: Injector): CreateDataConnectQueryResult<ListQuestionsData, undefined>;

type CreateQuizSessionOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateQuizSessionData, FirebaseError, undefined>;
export function injectCreateQuizSession(options?: CreateQuizSessionOptions, injector?: Injector): CreateDataConnectMutationResult<CreateQuizSessionData, undefined, >;

type UpdateQuizSessionOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateQuizSessionData, FirebaseError, undefined>;
export function injectUpdateQuizSession(options?: UpdateQuizSessionOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateQuizSessionData, undefined, >;

type DeleteQuizSessionOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteQuizSessionData, FirebaseError, undefined>;
export function injectDeleteQuizSession(options?: DeleteQuizSessionOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteQuizSessionData, undefined, >;

export type GetQuizSessionOptions = () => Omit<CreateDataConnectQueryOptions<GetQuizSessionData, undefined>, 'queryFn'>;
export function injectGetQuizSession(options?: GetQuizSessionOptions, injector?: Injector): CreateDataConnectQueryResult<GetQuizSessionData, undefined>;

export type ListMySessionsOptions = () => Omit<CreateDataConnectQueryOptions<ListMySessionsData, undefined>, 'queryFn'>;
export function injectListMySessions(options?: ListMySessionsOptions, injector?: Injector): CreateDataConnectQueryResult<ListMySessionsData, undefined>;

type CreateUserAnswerOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateUserAnswerData, FirebaseError, undefined>;
export function injectCreateUserAnswer(options?: CreateUserAnswerOptions, injector?: Injector): CreateDataConnectMutationResult<CreateUserAnswerData, undefined, >;

type UpdateUserAnswerOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateUserAnswerData, FirebaseError, undefined>;
export function injectUpdateUserAnswer(options?: UpdateUserAnswerOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateUserAnswerData, undefined, >;

type DeleteUserAnswerOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteUserAnswerData, FirebaseError, undefined>;
export function injectDeleteUserAnswer(options?: DeleteUserAnswerOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteUserAnswerData, undefined, >;

export type GetUserAnswerOptions = () => Omit<CreateDataConnectQueryOptions<GetUserAnswerData, undefined>, 'queryFn'>;
export function injectGetUserAnswer(options?: GetUserAnswerOptions, injector?: Injector): CreateDataConnectQueryResult<GetUserAnswerData, undefined>;

export type ListUserAnswersOptions = () => Omit<CreateDataConnectQueryOptions<ListUserAnswersData, undefined>, 'queryFn'>;
export function injectListUserAnswers(options?: ListUserAnswersOptions, injector?: Injector): CreateDataConnectQueryResult<ListUserAnswersData, undefined>;

type CreateBookmarkOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateBookmarkData, FirebaseError, undefined>;
export function injectCreateBookmark(options?: CreateBookmarkOptions, injector?: Injector): CreateDataConnectMutationResult<CreateBookmarkData, undefined, >;

type DeleteBookmarkOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteBookmarkData, FirebaseError, undefined>;
export function injectDeleteBookmark(options?: DeleteBookmarkOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteBookmarkData, undefined, >;

export type GetBookmarkOptions = () => Omit<CreateDataConnectQueryOptions<GetBookmarkData, undefined>, 'queryFn'>;
export function injectGetBookmark(options?: GetBookmarkOptions, injector?: Injector): CreateDataConnectQueryResult<GetBookmarkData, undefined>;

export type ListMyBookmarksOptions = () => Omit<CreateDataConnectQueryOptions<ListMyBookmarksData, undefined>, 'queryFn'>;
export function injectListMyBookmarks(options?: ListMyBookmarksOptions, injector?: Injector): CreateDataConnectQueryResult<ListMyBookmarksData, undefined>;
