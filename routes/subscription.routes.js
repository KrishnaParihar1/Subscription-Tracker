import { Router} from 'express';
const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.get('/:id', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.post('/', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.put('/', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.delete('/:id', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.get('/', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.put('/', (req, res) => {
  res.send('Get all subscriptions');
});
subscriptionRouter.get('/', (req, res) => {
  res.send('Get all subscriptions');
});

export default subscriptionRouter;