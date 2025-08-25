import {
  users,
  products,
  categories,
  addresses,
  carts,
  cartItems,
  orders,
  orderItems,
  reviews,
  trainingSessions,
  supportTickets,
  warrantyClaims,
  type User,
  type UpsertUser,
  type Product,
  type InsertProduct,
  type Category,
  type InsertCategory,
  type Address,
  type InsertAddress,
  type Cart,
  type InsertCart,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Review,
  type InsertReview,
  type TrainingSession,
  type InsertTrainingSession,
  type SupportTicket,
  type InsertSupportTicket,
  type WarrantyClaim,
  type InsertWarrantyClaim,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, like, ilike, sql, count } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserLanguage(id: string, language: string): Promise<User>;
  updateUserAccessibilitySettings(id: string, settings: any): Promise<User>;

  // Category operations
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  // Product operations
  getProducts(filters?: {
    categoryId?: string;
    featured?: boolean;
    active?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ products: Product[]; total: number }>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  updateProductStock(id: string, quantity: number): Promise<Product>;

  // Address operations
  getUserAddresses(userId: string): Promise<Address[]>;
  getAddressById(id: string): Promise<Address | undefined>;
  createAddress(address: InsertAddress): Promise<Address>;
  updateAddress(id: string, address: Partial<InsertAddress>): Promise<Address>;
  deleteAddress(id: string): Promise<void>;
  setDefaultAddress(userId: string, addressId: string): Promise<void>;

  // Cart operations
  getCartByUserId(userId: string): Promise<Cart | undefined>;
  getCartBySessionId(sessionId: string): Promise<Cart | undefined>;
  createCart(cart: InsertCart): Promise<Cart>;
  getCartItems(cartId: string): Promise<CartItem[]>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem>;
  removeCartItem(id: string): Promise<void>;
  clearCart(cartId: string): Promise<void>;

  // Order operations
  getOrders(filters?: {
    userId?: string;
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ orders: Order[]; total: number }>;
  getOrderById(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order>;
  updatePaymentStatus(id: string, paymentStatus: string, paymentIntentId?: string): Promise<Order>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;

  // Review operations
  getProductReviews(productId: string, limit?: number, offset?: number): Promise<{ reviews: Review[]; total: number }>;
  getUserReviews(userId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReviewApproval(id: string, isApproved: boolean): Promise<Review>;

  // Training operations
  getUserTrainingSessions(userId: string): Promise<TrainingSession[]>;
  getTrainingSessionById(id: string): Promise<TrainingSession | undefined>;
  createTrainingSession(session: InsertTrainingSession): Promise<TrainingSession>;
  updateTrainingSessionStatus(id: string, status: string, completionNotes?: string): Promise<TrainingSession>;

  // Support operations
  getUserSupportTickets(userId: string): Promise<SupportTicket[]>;
  getSupportTicketById(id: string): Promise<SupportTicket | undefined>;
  createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket>;
  updateSupportTicketStatus(id: string, status: string): Promise<SupportTicket>;
  assignSupportTicket(id: string, assignedTo: string): Promise<SupportTicket>;

  // Warranty operations
  getUserWarrantyClaims(userId: string): Promise<WarrantyClaim[]>;
  getWarrantyClaimById(id: string): Promise<WarrantyClaim | undefined>;
  createWarrantyClaim(claim: InsertWarrantyClaim): Promise<WarrantyClaim>;
  updateWarrantyClaimStatus(id: string, status: string, resolution?: string): Promise<WarrantyClaim>;

  // Admin/Analytics operations
  getDashboardStats(): Promise<{
    totalOrders: number;
    totalRevenue: string;
    activeCustomers: number;
    totalProducts: number;
    recentOrders: Order[];
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          profileImageUrl: userData.profileImageUrl,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserLanguage(id: string, language: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ language, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserAccessibilitySettings(id: string, settings: any): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ accessibilitySettings: settings, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db
      .select()
      .from(categories)
      .where(eq(categories.isActive, true))
      .orderBy(asc(categories.sortOrder), asc(categories.nameEn));
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category> {
    const [updatedCategory] = await db
      .update(categories)
      .set({ ...category, updatedAt: new Date() })
      .where(eq(categories.id, id))
      .returning();
    return updatedCategory;
  }

  async deleteCategory(id: string): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  // Product operations
  async getProducts(filters: {
    categoryId?: string;
    featured?: boolean;
    active?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  } = {}): Promise<{ products: Product[]; total: number }> {
    const { categoryId, featured, active = true, search, limit = 50, offset = 0 } = filters;

    let query = db.select().from(products);
    let countQuery = db.select({ count: count() }).from(products);

    const conditions = [];
    if (active !== undefined) {
      conditions.push(eq(products.isActive, active));
    }
    if (categoryId) {
      conditions.push(eq(products.categoryId, categoryId));
    }
    if (featured !== undefined) {
      conditions.push(eq(products.isFeatured, featured));
    }
    if (search) {
      conditions.push(
        sql`(${products.nameEn} ILIKE ${`%${search}%`} OR ${products.nameAr} ILIKE ${`%${search}%`} OR ${products.descriptionEn} ILIKE ${`%${search}%`} OR ${products.descriptionAr} ILIKE ${`%${search}%`})`
      );
    }

    if (conditions.length > 0) {
      const whereCondition = conditions.length === 1 ? conditions[0] : and(...conditions);
      query = query.where(whereCondition);
      countQuery = countQuery.where(whereCondition);
    }

    const [productResults, totalResults] = await Promise.all([
      query.orderBy(desc(products.isFeatured), desc(products.createdAt)).limit(limit).offset(offset),
      countQuery,
    ]);

    return {
      products: productResults,
      total: totalResults[0].count,
    };
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.slug, slug));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const [updatedProduct] = await db
      .update(products)
      .set({ ...product, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async updateProductStock(id: string, quantity: number): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ stockQuantity: quantity, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  // Address operations
  async getUserAddresses(userId: string): Promise<Address[]> {
    return await db
      .select()
      .from(addresses)
      .where(eq(addresses.userId, userId))
      .orderBy(desc(addresses.isDefault), desc(addresses.createdAt));
  }

  async getAddressById(id: string): Promise<Address | undefined> {
    const [address] = await db.select().from(addresses).where(eq(addresses.id, id));
    return address;
  }

  async createAddress(address: InsertAddress): Promise<Address> {
    const [newAddress] = await db.insert(addresses).values(address).returning();
    return newAddress;
  }

  async updateAddress(id: string, address: Partial<InsertAddress>): Promise<Address> {
    const [updatedAddress] = await db
      .update(addresses)
      .set({ ...address, updatedAt: new Date() })
      .where(eq(addresses.id, id))
      .returning();
    return updatedAddress;
  }

  async deleteAddress(id: string): Promise<void> {
    await db.delete(addresses).where(eq(addresses.id, id));
  }

  async setDefaultAddress(userId: string, addressId: string): Promise<void> {
    // First, remove default flag from all user addresses
    await db
      .update(addresses)
      .set({ isDefault: false })
      .where(eq(addresses.userId, userId));

    // Then set the specified address as default
    await db
      .update(addresses)
      .set({ isDefault: true })
      .where(and(eq(addresses.id, addressId), eq(addresses.userId, userId)));
  }

  // Cart operations
  async getCartByUserId(userId: string): Promise<Cart | undefined> {
    const [cart] = await db.select().from(carts).where(eq(carts.userId, userId));
    return cart;
  }

  async getCartBySessionId(sessionId: string): Promise<Cart | undefined> {
    const [cart] = await db.select().from(carts).where(eq(carts.sessionId, sessionId));
    return cart;
  }

  async createCart(cart: InsertCart): Promise<Cart> {
    const [newCart] = await db.insert(carts).values(cart).returning();
    return newCart;
  }

  async getCartItems(cartId: string): Promise<CartItem[]> {
    return await db
      .select()
      .from(cartItems)
      .where(eq(cartItems.cartId, cartId))
      .orderBy(desc(cartItems.createdAt));
  }

  async addCartItem(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const [existingItem] = await db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.cartId, item.cartId), eq(cartItems.productId, item.productId)));

    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({ 
          quantity: existingItem.quantity + item.quantity,
          updatedAt: new Date()
        })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Create new item
      const [newItem] = await db.insert(cartItems).values(item).returning();
      return newItem;
    }
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [updatedItem] = await db
      .update(cartItems)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(cartItems.id, id))
      .returning();
    return updatedItem;
  }

  async removeCartItem(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(cartId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.cartId, cartId));
  }

  // Order operations
  async getOrders(filters: {
    userId?: string;
    status?: string;
    limit?: number;
    offset?: number;
  } = {}): Promise<{ orders: Order[]; total: number }> {
    const { userId, status, limit = 50, offset = 0 } = filters;

    let query = db.select().from(orders);
    let countQuery = db.select({ count: count() }).from(orders);

    const conditions = [];
    if (userId) {
      conditions.push(eq(orders.userId, userId));
    }
    if (status) {
      conditions.push(eq(orders.status, status));
    }

    if (conditions.length > 0) {
      const whereCondition = conditions.length === 1 ? conditions[0] : and(...conditions);
      query = query.where(whereCondition);
      countQuery = countQuery.where(whereCondition);
    }

    const [orderResults, totalResults] = await Promise.all([
      query.orderBy(desc(orders.createdAt)).limit(limit).offset(offset),
      countQuery,
    ]);

    return {
      orders: orderResults,
      total: totalResults[0].count,
    };
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber));
    return order;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    const updateData: any = { status, updatedAt: new Date() };
    
    if (status === 'shipped') {
      updateData.shippedAt = new Date();
    } else if (status === 'delivered') {
      updateData.deliveredAt = new Date();
    }

    const [updatedOrder] = await db
      .update(orders)
      .set(updateData)
      .where(eq(orders.id, id))
      .returning();
    return updatedOrder;
  }

  async updatePaymentStatus(id: string, paymentStatus: string, paymentIntentId?: string): Promise<Order> {
    const updateData: any = { paymentStatus, updatedAt: new Date() };
    if (paymentIntentId) {
      updateData.paymentIntentId = paymentIntentId;
    }

    const [updatedOrder] = await db
      .update(orders)
      .set(updateData)
      .where(eq(orders.id, id))
      .returning();
    return updatedOrder;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, orderId))
      .orderBy(desc(orderItems.createdAt));
  }

  async createOrderItem(item: InsertOrderItem): Promise<OrderItem> {
    const [newItem] = await db.insert(orderItems).values(item).returning();
    return newItem;
  }

  // Review operations
  async getProductReviews(productId: string, limit = 10, offset = 0): Promise<{ reviews: Review[]; total: number }> {
    const [reviewResults, totalResults] = await Promise.all([
      db
        .select()
        .from(reviews)
        .where(and(eq(reviews.productId, productId), eq(reviews.isApproved, true)))
        .orderBy(desc(reviews.createdAt))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(reviews)
        .where(and(eq(reviews.productId, productId), eq(reviews.isApproved, true))),
    ]);

    return {
      reviews: reviewResults,
      total: totalResults[0].count,
    };
  }

  async getUserReviews(userId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.userId, userId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }

  async updateReviewApproval(id: string, isApproved: boolean): Promise<Review> {
    const [updatedReview] = await db
      .update(reviews)
      .set({ isApproved, updatedAt: new Date() })
      .where(eq(reviews.id, id))
      .returning();
    return updatedReview;
  }

  // Training operations
  async getUserTrainingSessions(userId: string): Promise<TrainingSession[]> {
    return await db
      .select()
      .from(trainingSessions)
      .where(eq(trainingSessions.userId, userId))
      .orderBy(desc(trainingSessions.scheduledAt));
  }

  async getTrainingSessionById(id: string): Promise<TrainingSession | undefined> {
    const [session] = await db.select().from(trainingSessions).where(eq(trainingSessions.id, id));
    return session;
  }

  async createTrainingSession(session: InsertTrainingSession): Promise<TrainingSession> {
    const [newSession] = await db.insert(trainingSessions).values(session).returning();
    return newSession;
  }

  async updateTrainingSessionStatus(id: string, status: string, completionNotes?: string): Promise<TrainingSession> {
    const updateData: any = { status, updatedAt: new Date() };
    if (completionNotes) {
      updateData.completionNotes = completionNotes;
    }

    const [updatedSession] = await db
      .update(trainingSessions)
      .set(updateData)
      .where(eq(trainingSessions.id, id))
      .returning();
    return updatedSession;
  }

  // Support operations
  async getUserSupportTickets(userId: string): Promise<SupportTicket[]> {
    return await db
      .select()
      .from(supportTickets)
      .where(eq(supportTickets.userId, userId))
      .orderBy(desc(supportTickets.createdAt));
  }

  async getSupportTicketById(id: string): Promise<SupportTicket | undefined> {
    const [ticket] = await db.select().from(supportTickets).where(eq(supportTickets.id, id));
    return ticket;
  }

  async createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket> {
    // Generate ticket number
    const ticketNumber = `TV-${Date.now()}`;
    const [newTicket] = await db
      .insert(supportTickets)
      .values({ ...ticket, ticketNumber })
      .returning();
    return newTicket;
  }

  async updateSupportTicketStatus(id: string, status: string): Promise<SupportTicket> {
    const [updatedTicket] = await db
      .update(supportTickets)
      .set({ status, updatedAt: new Date() })
      .where(eq(supportTickets.id, id))
      .returning();
    return updatedTicket;
  }

  async assignSupportTicket(id: string, assignedTo: string): Promise<SupportTicket> {
    const [updatedTicket] = await db
      .update(supportTickets)
      .set({ assignedTo, updatedAt: new Date() })
      .where(eq(supportTickets.id, id))
      .returning();
    return updatedTicket;
  }

  // Warranty operations
  async getUserWarrantyClaims(userId: string): Promise<WarrantyClaim[]> {
    return await db
      .select()
      .from(warrantyClaims)
      .where(eq(warrantyClaims.userId, userId))
      .orderBy(desc(warrantyClaims.createdAt));
  }

  async getWarrantyClaimById(id: string): Promise<WarrantyClaim | undefined> {
    const [claim] = await db.select().from(warrantyClaims).where(eq(warrantyClaims.id, id));
    return claim;
  }

  async createWarrantyClaim(claim: InsertWarrantyClaim): Promise<WarrantyClaim> {
    // Generate claim number
    const claimNumber = `WC-${Date.now()}`;
    const [newClaim] = await db
      .insert(warrantyClaims)
      .values({ ...claim, claimNumber })
      .returning();
    return newClaim;
  }

  async updateWarrantyClaimStatus(id: string, status: string, resolution?: string): Promise<WarrantyClaim> {
    const updateData: any = { status, updatedAt: new Date() };
    if (resolution) {
      updateData.resolution = resolution;
    }
    if (status === 'completed') {
      updateData.resolvedAt = new Date();
    }

    const [updatedClaim] = await db
      .update(warrantyClaims)
      .set(updateData)
      .where(eq(warrantyClaims.id, id))
      .returning();
    return updatedClaim;
  }

  // Admin/Analytics operations
  async getDashboardStats(): Promise<{
    totalOrders: number;
    totalRevenue: string;
    activeCustomers: number;
    totalProducts: number;
    recentOrders: Order[];
  }> {
    const [
      totalOrdersResult,
      totalRevenueResult,
      activeCustomersResult,
      totalProductsResult,
      recentOrders,
    ] = await Promise.all([
      db.select({ count: count() }).from(orders),
      db.select({ revenue: sql<string>`COALESCE(SUM(${orders.total}), 0)` }).from(orders).where(eq(orders.paymentStatus, 'paid')),
      db.select({ count: count() }).from(users).where(eq(users.role, 'customer')),
      db.select({ count: count() }).from(products).where(eq(products.isActive, true)),
      db.select().from(orders).orderBy(desc(orders.createdAt)).limit(5),
    ]);

    return {
      totalOrders: totalOrdersResult[0].count,
      totalRevenue: totalRevenueResult[0].revenue || '0',
      activeCustomers: activeCustomersResult[0].count,
      totalProducts: totalProductsResult[0].count,
      recentOrders,
    };
  }
}

export const storage = new DatabaseStorage();
