import img from "../src/img/Logo (26).png"
import time from "../src/img/Life Time Acces.png"
import mentor from "../src/img/Expert Mentor.png"
import courses from "../src/img/100K+ Courses.png"
import review from "../src/img/Review.png"
import course from "../src/img/Course.png"
import student from "../src/img/Active Students.png"
import actmentor from "../src/img/Active Mentor.png"
import Countries from "../src/img/Countries.png"
import Accent from "../src/img/Accent.png"
import stutio from "../src/img/05.png"
import logo from "../src/img/01.png"
import ipsum from "../src/img/02.png"





export function App(){
  return <>
  <div className="divinp">
  <img className="imglogo" src={img} alt="" />
  <input className="inpsearch" type="text" placeholder="Search"/>
  <h3 className="category">Category</h3>
  <h3 className="category">Become an Mentor</h3>
  <div style={{marginLeft:"50px",marginTop:"10px"}}>
  <button className="login">Login</button>
  <button className="loginn">Sign up</button>
  </div>
  </div>
  <div className="divfind">
    <div className="divflex">
    <div>
      <h1 className="textfind">Find the Best Courses and Amazing Mentor</h1>
      <h5 className="lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor rhoncus </h5>
      <input className="inptype" type="text" placeholder="Type in the course you want to learn"/>
      <button className="btnsave">save</button>
      <div className="timediv">
      <img src={time} alt="" />
      <img src={mentor} alt="" />
      <img src={courses} alt="" />
      </div>
    </div>
    <div>
      <div>
        <div className="divtotal">
          <img className="review" src={review} alt="" />
        </div>
      </div>
    </div>
    </div>
  </div>
  <h1 className="trending">Trending Courses</h1>
  <div className="courses">
    <h2 className="allbtn">All</h2>
    <h2>Business</h2>
    <h2>Art & Design</h2>
    <h2>Development</h2>
    <h2>Marketing</h2>
  </div>
  <div style={{display:"flex",justifyContent:"space-between"}}>
    <div style={{width:"200px",boxShadow:"3px 1px 3px 1px grey",marginLeft:"20px",marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>UI/UX Design</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>Interpersonal skills - work better with others!</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$342</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>Web Developer</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>How to become an Expert Web Developer</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$640</h3>
        <h3>$735</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>UX Research</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>User Experience Design Essentials</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$826</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>3D Design</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>Creating 3D Modelling in Blender </h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$710</h3>
      </div>
    </div>
  </div>
   <div style={{display:"flex",justifyContent:"space-between"}}>
    <div style={{width:"200px",marginLeft:"20px",marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>UI/UX Design</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>Interpersonal skills - work better with others!</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$342</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>Web Developer</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>How to become an Expert Web Developer</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$640</h3>
        <h3>$735</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>UX Research</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>User Experience Design Essentials</h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$826</h3>
      </div>
    </div>
    <div style={{marginTop:"50px"}}>
      <div style={{width:"200px",backgroundColor:"#CCCCCC", height:"200px"}}></div>
      <h4 style={{textAlign:"center",width:"140px",marginTop:"-22px",border:"1px solid grey",padding:"10px",borderRadius:"10px",marginLeft:"15px",backgroundColor:"#4586D6",color:"white"}}>3D Design</h4>
      <h3 style={{width:"200px",fontSize:"16px"}}>Creating 3D Modelling in Blender </h3>
      <h3 style={{width:"250px",fontSize:"18px",color:"red"}}>Tanah Air Team</h3>
      <div style={{display:"flex",marginTop:"-20px"}}>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3>⭐</h3>
      <h3 style={{marginTop:"21px",marginLeft:"10px",}}>(2078)</h3>
      </div>
      <div style={{display:"flex",gap:"20px",marginTop:"-20px"}}>
        <h3 className="oldPrice">$642</h3>
        <h3>$710</h3>
      </div>
    </div>
  </div>
  <h1 style={{fontSize:"22px",textAlign:"center",marginTop:"100px",border:"1px solid grey", width:"300px",padding:"10px",borderRadius:"10px",backgroundColor:"#F72585",color:"white",marginLeft:"500px"}}>More Courses</h1>
  <h1 style={{marginTop:"50px",marginLeft:"30px"}}>Top Categories</h1>
   <div style={{display:"flex",justifyContent:"space-around"}}>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Art & Design</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Business</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Copy Writing</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Marketing</h1>
    </div>
   </div>
    <div style={{display:"flex",justifyContent:"space-around",marginTop:"30px"}}>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Programming</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Photography</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"220px",color:"white"}}>Videography</h1>
    </div>
    <div style={{width:"300px",height:"300px",backgroundColor:"#666666",borderRadius:"10px"}}>
      <h1 style={{textAlign:"center",paddingTop:"190px",color:"white"}}>Personal Development</h1>
    </div>
   </div>
   <div style={{display:"flex",justifyContent:"space-around",marginTop:'100px'}}>
    <img src={course} alt="" />
    <img src={student} alt="" />
    <img src={actmentor} alt="" />
    <img src={Countries} alt="" />
   </div>
   <img style={{marginLeft:"1230px",marginTop:"50px"}} src={Accent} alt="" />
  <div style={{display:"flex"}}>
    <div style={{width:"500px",height:"560px",backgroundColor:"#CCCCCC",borderRadius:'10px',marginLeft:"40px"}}>
    </div>
    <div>
    <h1 style={{fontSize:"50px",marginLeft:"50px"}}>Become an Mentor</h1>
    <h1 style={{color:"#BFBFBF",width:"800px",marginLeft:"50px",marginBottom:"40px",fontSize:"26px",marginTop:"80px"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non id proin elit placerat. Lectus morbi amet et aliquam magna mauris.</h1>
    <h1 style={{color:"#BFBFBF",width:"800px",marginLeft:"50px",marginBottom:"40px",fontSize:"26px"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat eu in orci, nunc amet libero. Nam scelerisque vestibulum bibendum a turpis. Ante feugiat lectus massa, odio amet. Auctor sit mattis non id proin elit placerat. Lectus morbi amet et aliquam magna mauris.</h1>
    <button style={{marginLeft:"50px",padding:"10px",width:"200px",fontSize:"22px",borderRadius:"10px",backgroundColor:"#F72585",border:"#F72585",color:"white"}}>Start Teaching</button>
    </div>
  </div>
   <div style={{display:"flex",marginTop:"150px"}}>
    <div style={{width:"400px",height:"360px",backgroundColor:"#CCCCCC",borderRadius:'10px',marginLeft:"40px"}}>
    </div>
    <div>
      <h1 style={{fontSize:"30px",width:"700px",marginLeft:"40px",marginTop:"50px"}}>After studying here I gained new knowledge and insights. The mentor was very friendly and guided me to get the knowledge I wanted. Thank you!</h1>
      <h5 style={{marginLeft:"40px",fontSize:"25px",marginTop:"120px"}}>KecekArif</h5>
      <h6 style={{marginLeft:"40px",fontSize:"22px",marginTop:"-20px",color:"#D7D7D7"}}>Yang punya Surabaya nanti kapan - kapan tapi</h6>
    </div>
  </div>
  <h1 style={{textAlign:"center",marginTop:"140px"}}>Trusted by Company</h1>
 <div style={{display:"flex",justifyContent:'space-between',marginTop:"100px"}}>
  <img src={stutio} alt="" />
  <img src={logo} alt="" />
  <img src={ipsum} alt="" />
  <img src={stutio} alt="" />
 </div>
  <h1 style={{marginTop:"140px"}}>The Latest Blog</h1>
<div style={{display:"flex",justifyContent:"space-around",marginTop:"50px"}}>
  <div style={{boxShadow:"0px 3px 3px 4px grey",width:"320px"}}>
    <div style={{justifyContent:"space-between",marginLeft:"10px",marginTop:"5px"}}>
  <div style={{width:"300px",height:"300px",backgroundColor:"#CCCCCC",borderRadius:"10px"}}></div>
  <div style={{display:"flex",gap:"20px"}}>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
  </div>
  <h1 style={{width:"300px",fontSize:"22px"}}>10 graphic design trends to get you inspired in 2021</h1>
  <h3 style={{width:"360px",fontSize:"17px",marginTop:"30px",color:"#CCCCCC",marginTop:"17px"}}>Lorem ipsum dolor sit amet, consec tetur adipiscing elit, sed do eiusmod.</h3>
  <h1 style={{marginTop:"20px",color:"#F84094",fontSize:"25px"}}>Read More</h1>
    </div>
  </div>
   <div style={{boxShadow:"0px 3px 3px 4px grey",width:"320px"}}>
    <div style={{justifyContent:"space-between",marginLeft:"10px",marginTop:"5px"}}>
  <div style={{width:"300px",height:"300px",backgroundColor:"#CCCCCC",borderRadius:"10px"}}></div>
  <div style={{display:"flex",gap:"20px"}}>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
  </div>
  <h1 style={{width:"300px",fontSize:"22px"}}>10 graphic design trends to get you inspired in 2021</h1>
  <h3 style={{width:"360px",fontSize:"17px",marginTop:"30px",color:"#CCCCCC",marginTop:"17px"}}>Lorem ipsum dolor sit amet, consec tetur adipiscing elit, sed do eiusmod.</h3>
  <h1 style={{marginTop:"20px",color:"#F84094",fontSize:"25px"}}>Read More</h1>
    </div>
  </div>
   <div style={{boxShadow:"0px 3px 3px 4px grey",width:"320px"}}>
    <div style={{justifyContent:"space-between",marginLeft:"10px",marginTop:"5px"}}>
  <div style={{width:"300px",height:"300px",backgroundColor:"#CCCCCC",borderRadius:"10px"}}></div>
  <div style={{display:"flex",gap:"20px"}}>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
     <p style={{color:"#CCCCCC"}}>3, Mei 2021</p>
  </div>
  <h1 style={{width:"300px",fontSize:"22px"}}>10 graphic design trends to get you inspired in 2021</h1>
  <h3 style={{width:"360px",fontSize:"17px",marginTop:"30px",color:"#CCCCCC",marginTop:"17px"}}>Lorem ipsum dolor sit amet, consec tetur adipiscing elit, sed do eiusmod.</h3>
  <h1 style={{marginTop:"20px",color:"#F84094",fontSize:"25px"}}>Read More</h1>
    </div>
  </div>
</div>


<div style={{width:"100%",height:"400px",backgroundColor:"#021934",marginTop:"150px"}}>
 <div style={{display:"flex",gap:"50px"}}>
    
    <div>

  <div >
    <img style={{padding:"20px"}} src={ipsum} alt="" />
    <h1 style={{width:"440px",fontSize:"22px",marginLeft:"30px",color:"#FFFFFF"}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet tristique placerat eleifend aliquam pellentesque facilisis ultrices. Imperdiet mus urna egestas at tellus. </h1>
    <div style={{display:"flex",gap:"30px",marginTop:"60px",marginLeft:"40px"}}>
      <h1 style={{color:"white",fontSize:"22px"}}>Privacy Policy</h1>
      <h1 style={{color:"white",fontSize:"22px"}}>Terms and Condition</h1>
    </div>
  </div>
    </div>

  <div>
    <div style={{marginTop:"150px",marginLeft:"90px"}}>
      <h1 style={{color:"white" }}>About</h1>
      <h4 style={{color:"white" }}>About us</h4>
      <h4 style={{color:"white" }}>Mentor</h4>
      <h4 style={{color:"white" }}>Contact Us</h4>
    </div>
  </div>


   <div>
    <div style={{marginTop:"150px",marginLeft:"90px"}}>
      <h1 style={{color:"white" }}>Support</h1>
      <h4 style={{color:"white" }}>Careers</h4>
      <h4 style={{color:"white" }}>Help & Support</h4>
      <h4 style={{color:"white" }}>Blog</h4>
    </div>
  </div>




  <div>
    <div style={{marginTop:"150px",marginLeft:"70px"}}>
      <h1 style={{color:"white" }}>Company</h1>
      <h4 style={{color:"white" }}>Privacy Policy</h4>
      <h4 style={{color:"white" }}>Terms of Service</h4>
      <h4 style={{color:"white" }}>Code of Conduct</h4>
      <h1 style={{fontSize:"14px",marginTop:"60px",color:"white",marginLeft:"30px"}}>@2020 TanahAir Studio. All rights reserved.</h1>
    </div>
  </div>


 </div>
</div>


  </>
}