//Project story:
//-------------
///“We are building the data engine of an online learning platform(like Udemy / Coursera / company LMS).Frontend and backend will later consume THIS logic.”

//Data setup:
//-----------
const users = [
  { id: 1, name: "Ravi", role: "student", active: true },
  { id: 2, name: "Anil", role: "admin", active: true },
  { id: 3, name: "Suman", role: "student", active: false }
];

const courses = [
  { id: 101, title: "JavaScript", price: 999, published: true },
  { id: 102, title: "React", price: 1499, published: false },
  { id: 103, title: "Node", price: 1299, published: true }
];

const cart = [
  { courseId: 101, qty: 1 },
  { courseId: 103, qty: 2 }
];

const roles = {
  admin: ["create", "update", "delete", "view"],
  student: ["view"]
};


//TASKS
//------
//MODULE-1 :USER PROCESSING ENGINE
  //-> Get only active users
    const activeUsers = users.filter(user => user.active);
     console.log("Active Users:", activeUsers);
    
  //-> Extract names of active users
  const activeUserNames = activeUsers.map(user => user.name);
  console.log("Active User Names:", activeUserNames);

  //-> Check if any admin exists
  const hasAdmin = users.some(user => user.role === "admin");
  console.log("Is Admin Present:", hasAdmin);

  //-> Find user by id
  const findUserById = (id) => users.find(user => user.id === id);
    console.log("User with ID 2:", findUserById(2));    
  //-> Deactivate a user immutably
  const deactivateUser = (userId) =>
  users.map(user =>
    user.id === userId ? { ...user, active: false } : user
  );
  console.log("Users after deactivation:", deactivateUser(1));


//MODULE 2: COURSE CATALOG ENGINE
  //-> Get published courses
  const publishedCourses = courses.filter(course => course.published);
console.log("Published Courses:", publishedCourses);
  //-> Sort courses by price (high → low)
  const sortedCourses = [...publishedCourses].sort((a, b) => b.price - a.price);
  console.log("Sorted Courses:", sortedCourses);

  //-> Extract { title, price } only
  const courseInfo = sortedCourses.map(course => ({ title: course.title, price: course.price }));
    console.log("Course Info:", courseInfo);

  //-> Calculate total value of published courses
  const totalValue = publishedCourses.reduce((sum, course) => sum + course.price, 0);
    console.log("Total Value of Published Courses:", totalValue);   

  //-> Add a new course immutably
  const addCourse = (newCourse) => [...courses, newCourse];
    console.log("Courses after addition:", addCourse({ id: 104, title: "Python", price: 1199, published: true }));


//MODULE 3: SHOPPING CART ENGINE 
  //-> Merge cart with courses to get full course info
  const cartWithCourseInfo = cart.map(item => {
    const course = courses.find(c => c.id === item.courseId);
    return { ...item, ...course };
  });
  console.log("Cart with Course Info:", cartWithCourseInfo);

  //-> Calculate total cart amount
  const totalCartAmount = cartWithCourseInfo.reduce((sum, item) => sum + (item.price * item.qty), 0);
    console.log("Total Cart Amount:", totalCartAmount);


  //-> Increase quantity of a course (immutably)
  const increaseQuantity = (courseId) =>
  cart.map(item =>
    item.courseId === courseId
      ? { ...item, qty: item.qty + 1 }
      : item
  );
    console.log("Cart after increasing quantity:", increaseQuantity(101));


  //-> Remove a course from cart
 const removeCourseFromCart = (courseId) =>
  cart.filter(item => item.courseId !== courseId);
    console.log("Cart after removal:", removeCourseFromCart(103));

  //-> Check if all cart items are paid courses
    const allPaidCourses = cartWithCourseInfo.every(item => item.price > 0);
    console.log("All Cart Items are Paid Courses:", allPaidCourses);

//MODULE 4: ROLE & PERMISSION ENGINE
  //-> Get all role names
  const roleNames = Object.keys(roles);
    console.log("Role Names:", roleNames);
  //-> Check if student can delete
  const studentCanDelete = roles.student.includes("delete");
    console.log("Can Student Delete:", studentCanDelete);
  //-> Create a flat list of all unique permissions
  const allPermissions = [...new Set(Object.values(roles).flat())];
    console.log("All Unique Permissions:", allPermissions);
  //-> Add new role moderator immutably
  const addRole = (newRole, permissions) => ({
    ...roles,
    [newRole]: permissions
  });   
    console.log("Roles after addition:", addRole("moderator", ["update", "view"]));