exports.home = (req,res)=> res.render("user/home");
exports.about = (req,res)=> res.render("user/about");
exports.contact = (req,res)=> res.render("user/contact_us");
exports.collections = (req,res)=> res.render("user/collections");
exports.login = (req,res)=> res.render("user/login");
exports.faq = (req,res)=> res.render("user/faq");
exports.signup = (req,res)=> res.render("user/signup");
exports.forgot = (req,res)=> res.render("user/forgot");
exports.howItWorks = (req,res)=> res.render("user/how_it_works");
exports.lahenga = (req,res)=> res.render("user/lahenga");
exports.lahenga1 = (req,res)=> res.render("user/lahenga1");

exports.dashboard = (req,res)=>{
  const user = {
    name:"Khushi",
    wallet:3200,
    activeRentals:2,
    listings:5,
    earnings:8700
  };
  res.render("user",{user});
};

exports.cart = (req,res)=>{
  const cartItems=[{
    id:1,
    name:"Red Bridal Lehenga",
    size:"M",
    price:2500,
    image:"/pictures/lehenga.jpg"
  }];

  const totalAmount = cartItems.reduce((sum,item)=> sum+item.price,0);
  res.render("user/cart",{cartItems,totalAmount});
};
