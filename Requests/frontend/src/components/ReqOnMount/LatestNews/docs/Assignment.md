## Description
Load data on init of view and show view-block

+ **Environment Modules**
    + Backend local mock-service
+ **Assignment**
  + Implement "Last news" block functionality. Show 4 last news in the separate block
+ **Business Domain**
    + Media "Last news" block


## Requirements
- information about last 4 news must be requested from the server
- request should be started on the first page render
- loading state must be shown 
- last news should be displayed as a set of News blocks
- if request is not successful, Error block should be displayed

## API
Mocked with mock-modules
URL: `https://localhost:3000/lastNews`
HTTP Method: `GET`


## Data Model

### Response Body
```typescript
type ResponseBody = News[];
```

### News
```typescript
type News = {
	id: UUID;
	pubDate: Date;
	title: string;
	leadText: string
}
```
