<?php

use App\Helpers\RestApi;
use App\Http\Controllers\AccessMenuController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\CareerConsultationController;
use App\Http\Controllers\CareerPrepMasteryCategoryController;
use App\Http\Controllers\CareerPrepMasteryController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\Checkout\CheckoutServices;
use App\Http\Controllers\Client\BookingHistory;
use App\Http\Controllers\Client\CareerConsultantController;
use App\Http\Controllers\Client\CareerPrepMasteryController as ClientPrepMasteryController;
use App\Http\Controllers\Client\DetailVideoRecordMentoring;
use App\Http\Controllers\Client\JobListingController;
use App\Http\Controllers\Client\TestimonialSection;
use App\Http\Controllers\Client\VideoRecordMentoring;
use App\Http\Controllers\Client\WebinarSeriesController as ClientWebinarSeriesController;
use App\Http\Controllers\JobsPortalController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ResumeController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\ServiceCategoryController;
use App\Http\Controllers\ServicePackageController;
use App\Http\Controllers\StatusController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WebinarSeriesController;
use App\Models\AccessMenu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
//     return $request->user();
// });

Route::prefix('v1')->group(function () {

    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register'])->middleware('isLogin');

    Route::prefix('auth')->group(function () {
        Route::post('/check', [AuthController::class, 'checkUser'])->middleware('auth:sanctum');
        Route::post('/profile', [AuthController::class, 'checkUser'])->middleware('auth:sanctum');
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/role', [AuthController::class, 'logout']);
        Route::post('/permissions', [AuthController::class, 'getPermission']);
        Route::post('/roles', [AuthController::class, 'getRole']);
    })->middleware('auth:sanctum');

    Route::middleware('auth:api')->group(function () {
        Route::prefix('user')->group(function () {
            Route::get('/', [UserController::class, 'Get']);
            Route::post('/store', [UserController::class, 'Store']);
            Route::post('{uuid}/show', [UserController::class, 'Show']);
            Route::put('{uuid}/update', [UserController::class, 'Update']);
            Route::delete('{uuid}/delete', [UserController::class, 'Destroy']);
        });

        Route::prefix('role')->group(function () {
            Route::get('/', [RoleController::class, 'Get']);
            Route::post('/store', [RoleController::class, 'Store']);
            Route::get('{uuid}/permissions', [RoleController::class, 'permissions']);
            Route::put('{uuid}/permissions', [RoleController::class, 'updatePermissions']);
            Route::post('{uuid}/show', [RoleController::class, 'Show']);
            Route::put('{uuid}/update', [RoleController::class, 'Update']);
            Route::delete('{uuid}/delete', [RoleController::class, 'Destroy']);
        });

        Route::prefix('permission')->group(function () {
            Route::get('/', [PermissionController::class, 'Get']);
            Route::post('/store', [PermissionController::class, 'Store']);
            Route::post('{uuid}/show', [PermissionController::class, 'Show']);
            Route::put('{uuid}/update', [PermissionController::class, 'Update']);
            Route::delete('{uuid}/delete', [PermissionController::class, 'Destroy']);
        });

        Route::prefix('access_menu')->group(function () {
            Route::get('/', [AccessMenuController::class, 'Get']);
            Route::post('/store', [AccessMenuController::class, 'Store']);
            Route::post('{uuid}/show', [AccessMenuController::class, 'Show']);
            Route::put('{uuid}/update', [AccessMenuController::class, 'Update']);
            Route::delete('{uuid}/delete', [AccessMenuController::class, 'Destroy']);
        });

        Route::prefix('select')->group(function () {
            Route::get('/permission', [PermissionController::class, 'getSelect']);
            Route::get('/category', [CategoryController::class, 'getSelect']);
            Route::get('/status', [StatusController::class, 'getSelect']);
        });

        Route::prefix('category')->group(function () {
            Route::get('/', [CategoryController::class, 'Get']);
            Route::post('/store', [CategoryController::class, 'Store']);
            Route::post('{uuid}/show', [CategoryController::class, 'Show']);
            Route::put('{uuid}/update', [CategoryController::class, 'Update']);
            Route::delete('{uuid}/delete', [CategoryController::class, 'Destroy']);
        });

        Route::prefix('status')->group(function () {
            Route::get('/', [StatusController::class, 'Get']);
            Route::post('/store', [StatusController::class, 'Store']);
            Route::post('{uuid}/show', [StatusController::class, 'Show']);
            Route::put('{uuid}/update', [StatusController::class, 'Update']);
            Route::delete('{uuid}/delete', [StatusController::class, 'Destroy']);
        });

        Route::prefix('product')->group(function () {
            Route::get('/', [ProductController::class, 'Get']);
            Route::post('/store', [ProductController::class, 'Store']);
            Route::post('{uuid}/show', [ProductController::class, 'Show']);
            Route::put('{uuid}/update', [ProductController::class, 'Update']);
            Route::delete('{uuid}/delete', [ProductController::class, 'Destroy']);
        });


        Route::post('menu', function () {
            try {
                $menus = AccessMenu::with('children')->where('parent_id', 0)->orderBy('id', 'asc')->get();

                $data = AccessMenuController::gettMenu($menus);

                return RestApi::success($data, 200, 'Menu data retrieved successfully');
            } catch (Exception $e) {
                return RestApi::error('Failed to retrieve menu data: ' . $e->getMessage(), 500);
            }
        });
    });
});
