## Meta

### Technical description
Lazy load of data by on button click in separate block

### Set of FP
- Request Object
- Request Sender
- Request Status Manager
- Request Statuses
- View Manager
- Request Loading View
- Request Success View
- Request Error View
- Request Success Handler
- Request Error Handler

### Set of FP implementations
// TODO

### Environment Modules
- Backend local mock-service

## Prerequisites
### Programming
- Async reactive programming
- Event-handling
- State Management
### JS
- Event Loop
- Callback functions
### Web API
- fetch
- XmlHttpRequest
- View manipulation (DOM, React, Vue, Angular, other)
- CSS colors, borders, layouts

## Business Domain
Media
"Recommended article" block

## Assignment
Implement "Recommended article" block functionality. Show new recommended article in the separate block on button clike

## Requirements
- implement separate block with one last recommended article
- article content should be hide after 500 characters under "Read more" link
- "Read more" functionality is not a part of this assignment (if user click on it nothing happens)
- on page load view "Do you want good article for you?" and "Get" button are displayed
- by click on button "Loading" view is displayed
- if article is loaded successfully, it should be displayed
- if request error occurs, "Sorry, a server error has occurred" view should be displayed
- if user click "Try again" button, "Loading" view should be displayed and block performs another one try to load an article
- if article is displayed, user can click on "Get" button again, "Loading" view is displayed, and block try to load another article

## API
URL: `http://localhost:3000/article?random=true`

HTTP Method: `GET`

## Data Model

### Response Body
```typescript
type ResponseBody = Article;
```

### News
```typescript
type Article = {
    id: UUID;
    pubDate: Date;
    author: string;
    title: string;
    content: string;
}
```
