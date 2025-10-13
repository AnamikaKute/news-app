import './CreateNews.css';
function CreateNews() {
   return (
      <div className='mainSectionOfcreateNews'>
         <div className='createNewsBox'>
            <div><input type='text' className='inputBox' placeholder='headline' /></div>
            <div><img /></div>
            <div><textarea typeof='text' rows={20} className='textareaField' placeholder='description' ></textarea></div>
            {/* <div className='buttonsSection'>
               <div className='likeAndDislikeBtn'>
                  <div>  <button className='likeButton'>Like</button></div>
                  <div>  <button className='dislikeButton'>Dislike</button></div>

               </div>
               <div className='likeAndDislikeBtn'>
                  <div>  <button className='editButton'>Edit</button></div>
                  <div>  <button className='deleteButton'>Delete</button></div>

               </div>
            </div> */}
            <div>Your Image</div>
            <div><input type='file' name='imageLoader'/></div>
            {/* <div className='buttonSection'>
               <div><button className='cancelandSaveButtons'>Cancel</button></div>
               <div><button className='cancelandSaveButtons'>Save</button></div>

            </div> */}
            {/* <div><input type='submit'   /></div> */}
         </div>



      </div>
   )
}
export default CreateNews;