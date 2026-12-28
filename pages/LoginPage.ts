 import{Page} from '@playwright/test';

    export class LoginPage{
        page: Page;
        constructor (page:Page){
        this.page=page;
    }

    async Login(){
    await this.page.goto('/');
    await this.page.getByPlaceholder('Username').fill('Admin');
    await this.page.getByPlaceholder('Password').fill('admin123');
    await this.page.getByRole('button',{name: "Login"}).click();

    }
}



    
