class User {
  public name:string;
  protected _login:string;
  protected _password:string;
  protected _grade:number;
  
  static count:number=0;

  constructor(name:string, login:string, password:string, grade:number) {
    this.name=name;
    this._login=login;
    this._password=password;
    this._grade=grade;
    User.count++;
  }

  get login():any {
    return this._login;
  }
  set login(val:string) {
    console.log("Невозможно изменить логин!");
  }

  get password():any {
    return "********";
  }
  set password(val:string) {
    this._password=val;
  }

  get grade():any {
    return "Неизвестное свойство grade";
  }
  set grade(val:any) {
    console.log("Неизвестное свойство grade");
  }

  showInfo():void {
    console.log(`Name: ${this.name}, Login: ${this._login}`);
  }

  eq(other:User):boolean {
    return this._grade===other._grade;
  }
  lt(other:User):boolean {
    return this._grade<other._grade;
  }
  gt(other:User):boolean {
    return this._grade>other._grade;
  }
}

class SuperUser extends User {
  public role:string;
  static count:number=0;

  constructor(name:string, login:string, password:string, role:string, grade:number) {
    super(name, login, password, grade);
    this.role=role;
    SuperUser.count++;
  }

  showInfo():void {
    console.log(`Name: ${this.name}, Login: ${this._login}, Role: ${this.role}`);
  }
}

const user1 = new User('Paul McCartney', 'paul', '1234', 3)
const user2 = new User('George Harrison', 'george', '5678', 2)
const user3 = new User('Richard Starkey', 'ringo', '8523', 3)
const admin = new SuperUser('John Lennon', 'john', '0000', 'admin', 5)

user1.showInfo()
admin.showInfo()

console.log(`Всего обычных пользователей: ${User.count}`);
console.log(`Всего супер-пользователей: ${SuperUser.count}`);

console.log(user1.lt(user2));
console.log(admin.gt(user3));
console.log(user1.eq(user3));

user3.name = 'Ringo Star'
user1.password = 'Pa$$w0rd'

console.log(user3.name)
console.log(user2.password)
console.log(user2.login)

user2.login = 'geo'

console.log(user3.grade)
admin.grade = 10
