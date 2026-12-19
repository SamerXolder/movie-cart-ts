import { Cart } from './Cart';
import { Movie } from './Movie';

describe('Cart и Movie', () => {
  let cart: Cart;
  let avengers: Movie;
  let inception: Movie;

  beforeEach(() => {
    cart = new Cart();

    avengers = new Movie(
      1,
      'Мстители',
      'The Avengers',
      2012,
      'США',
      '«Avengers Assemble!»',
      ['фантастика', 'боевик', 'фэнтези', 'приключения'],
      137,
      500
    );

    inception = new Movie(
      2,
      'Начало',
      'Inception',
      2010,
      'США',
      'Твой разум — место преступления',
      ['фантастика', 'триллер'],
      148,
      300
    );
  });

  test('Movie создаётся с нужными полями', () => {
    expect(avengers.id).toBe(1);
    expect(avengers.name).toBe('Мстители');
    expect(avengers.originalName).toBe('The Avengers');
    expect(avengers.year).toBe(2012);
    expect(avengers.country).toBe('США');
    expect(avengers.slogan).toBe('«Avengers Assemble!»');
    expect(avengers.genre).toEqual(['фантастика', 'боевик', 'фэнтези', 'приключения']);
    expect(avengers.time).toBe(137);
    expect(avengers.price).toBe(500);
  });

  test('добавление фильма в корзину и получение списка', () => {
    cart.add(avengers);
    expect(cart.getList()).toHaveLength(1);
    expect(cart.getList()[0]).toBe(avengers);
  });

  test('суммарная стоимость для пустой корзины = 0', () => {
    expect(cart.getTotalPrice()).toBe(0);
  });

  test('суммарная стоимость без скидки', () => {
    cart.add(avengers);
    cart.add(inception);
    expect(cart.getTotalPrice()).toBe(800);
  });

  test('суммарная стоимость со скидкой 10%', () => {
    cart.add(avengers);
    cart.add(inception);
    expect(cart.getTotalPriceWithDiscount(10)).toBe(720);
  });

  test('суммарная стоимость со скидкой 0%', () => {
    cart.add(avengers);
    expect(cart.getTotalPriceWithDiscount(0)).toBe(500);
  });

  test('удаление товара по id', () => {
    cart.add(avengers);
    cart.add(inception);
    cart.remove(1);
    expect(cart.getList()).toHaveLength(1);
    expect(cart.getList()[0].id).toBe(2);
    expect(cart.getTotalPrice()).toBe(300);
  });

  test('удаление несуществующего id не ломает корзину', () => {
    cart.add(avengers);
    cart.remove(999);
    expect(cart.getList()).toHaveLength(1);
  });
});