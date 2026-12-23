import Product from '../models/Product.js'

export const createProduct = async (req, res, next) => {
  try {
    const { name, price, quantity } = req.body

    if (!name || price === undefined || quantity === undefined) {
      return res.status(400).json({
        message: 'Name, price and quantity are required'
      })
    }

    const product = await Product.create({
      name,
      price,
      quantity
    })

    res.status(201).json({
      message: 'Product created successfully',
      productId: product._id
    })
  } catch (error) {
    next(error)
  }
}

export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).select('name price quantity')

    res.status(200).json(products)
  } catch (error) {
    next(error)
  }
}

export const createProducts = async (req, res, next) => {
  try {
    const products = req.body

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: 'Request body must be a non-empty array'
      })
    }

    const result = await Product.insertMany(products)

    res.status(201).json({
      message: 'Products created successfully',
      insertedCount: result.length
    })
  } catch (error) {
    next(error)
  }
}

export const updateProduct = async (req, res, next) => {
  try {
    const updates = req.body

    const result = await Product.updateOne(
      { name: req.params.name },
      { $set: updates },
      { runValidators: true }
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json({
      message: 'Product updated successfully',
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount
    })
  } catch (error) {
    next(error)
  }
}

export const updateManyProducts = async (req, res, next) => {
  try {
    const result = await Product.updateMany(
      { quantity: { $gt: 0 } },
      { $set: { inStock: true } },
      { runValidators: true }
    )

    res.status(200).json({
      message: 'Products updated successfully',
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount
    })
  } catch (error) {
    next(error)
  }
}

export const replaceProduct = async (req, res, next) => {
  try {
    const { name, price, quantity } = req.body

    const result = await Product.replaceOne(
      { name: req.params.name },
      { name, price, quantity },
      { runValidators: true }
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json({
      message: 'Product replaced successfully',
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount
    })
  } catch (error) {
    next(error)
  }
}

export const deleteProduct = async (req, res, next) => {
  try {
    const result = await Product.deleteOne({
      name: req.params.name
    })

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json({
      message: 'Product deleted successfully',
      deletedCount: result.deletedCount
    })
  } catch (error) {
    next(error)
  }
}

export const deleteManyProducts = async (req, res, next) => {
  try {
    const result = await Product.deleteMany({
      quantity: 0
    })

    res.status(200).json({
      message: 'Products deleted successfully',
      deletedCount: result.deletedCount
    })
  } catch (error) {
    next(error)
  }
}

export const getProductsWithCursor = async (req, res, next) => {
  let cursor

  try {
    cursor = Product.find().cursor()

    let totalProducts = 0

    for await (const product of cursor) {
      totalProducts++
    }

    res.status(200).json({
      message: 'Products processed successfully',
      totalProducts
    })
  } catch (error) {
    next(error)
  } finally {
    await cursor?.close()
  }
}

export const getOutOfStockProducts = async (req, res, next) => {
  let cursor

  try {
    cursor = Product.find({ quantity: 0 }).cursor()

    let totalProducts = 0

    for await (const product of cursor) {
      totalProducts++
    }

    res.status(200).json({
      message: 'Out of stock products processed successfully',
      totalProducts
    })
  } catch (error) {
    next(error)
  } finally {
    await cursor?.close()
  }
}

export const getProductsStats = async (req, res, next) => {
  try {
    const stats = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: '$quantity' },
          averagePrice: { $avg: '$price' }
        }
      }
    ])

    res.status(200).json(stats)
  } catch (error) {
    next(error)
  }
}
