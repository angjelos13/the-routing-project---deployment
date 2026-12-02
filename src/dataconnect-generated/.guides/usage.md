# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.


### Angular

The generated SDK creates injectable wrapper functions.

Here's an example:
```
import { injectCreateUser, injectUpdateUser, injectDeleteUser, injectGetUser, injectListAllUsers, injectCreateCategory, injectUpdateCategory, injectDeleteCategory, injectGetCategory, injectListCategories } from '@dataconnect/generated/angular';

@Component({
  selector: 'my-component',
  ...
})
class MyComponent {
  // The types of these injectors are available in angular/index.d.ts
  private readonly CreateUserOperation = injectCreateUser();
  private readonly UpdateUserOperation = injectUpdateUser();
  private readonly DeleteUserOperation = injectDeleteUser();
  private readonly GetUserOperation = injectGetUser();
  private readonly ListAllUsersOperation = injectListAllUsers();
  private readonly CreateCategoryOperation = injectCreateCategory();
  private readonly UpdateCategoryOperation = injectUpdateCategory();
  private readonly DeleteCategoryOperation = injectDeleteCategory();
  private readonly GetCategoryOperation = injectGetCategory();
  private readonly ListCategoriesOperation = injectListCategories();
  }
```

Each operation is a wrapper function around Tanstack Query Angular.

Here's an example:
```ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'simple-example',
  template: `
    @if (movies.isPending()) {
      Loading...
    }
    @if (movies.error()) {
      An error has occurred: {{ movies.error().message }}
    }
    @if (movies.data(); as data) {
      @for (movie of data.movies ; track
        movie.id) {
      <h1>{{ movie.title }}</h1>
      <p>{{ movie.synopsis }}</p>
      }
    }
  `
})
export class SimpleExampleComponent {
  http = inject(HttpClient)

  movies = injectListMovies();
}
```




## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateUser, deleteUser, getUser, listAllUsers, createCategory, updateCategory, deleteCategory, getCategory, listCategories } from '@dataconnect/generated';


// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpdateUser: 
const { data } = await UpdateUser(dataConnect);

// Operation DeleteUser: 
const { data } = await DeleteUser(dataConnect);

// Operation GetUser: 
const { data } = await GetUser(dataConnect);

// Operation ListAllUsers: 
const { data } = await ListAllUsers(dataConnect);

// Operation CreateCategory: 
const { data } = await CreateCategory(dataConnect);

// Operation UpdateCategory: 
const { data } = await UpdateCategory(dataConnect);

// Operation DeleteCategory: 
const { data } = await DeleteCategory(dataConnect);

// Operation GetCategory: 
const { data } = await GetCategory(dataConnect);

// Operation ListCategories: 
const { data } = await ListCategories(dataConnect);


```