import { Router } from 'express';
import { 
  getAuthors, 
  createAuthor, 
  updateAuthor, 
  deleteAuthor 
} from '../controllers/author.controller';

const router = Router();

router.get('/', getAuthors);
router.post('/', createAuthor);
router.patch('/:id', updateAuthor);
router.delete('/:id', deleteAuthor);

export default router;
