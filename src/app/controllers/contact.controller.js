const ContactService = require("../services/contact.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");
const { update } = require("../../../../NguyenMinhKiet_B2308368_CT449_Backend1/src/app/controllers/contact.controller");

//Create and Save a new Contact
exports.create = async (req, res, next) => {
    if (!req.body.name) {
        return next(new ApiError(400, "Name is required"));
    }
    try {
        const contactService = new ContactService(MongoDB.client);
        const contact = await contactService.create(req.body);
        return res.send(contact);
    } catch (error) {
        return next(new ApiError(500, "Error creating contact"));
    }
};

exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const contactService = new ContactService(MongoDB.client);
        const { name } = req.query;
        if (name) {
            documents = await contactService.findByName(name);
        }
        else{
            documents = await contactService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "Error finding contacts"));
    }
    return res.send(documents);
};

exports.findOne = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Contact not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retriving contact with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if(Object.keys(req.body).length === 0){
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.update(req.params.id, req.body);

        if(!document){
            return next(new ApiError(404, "Contact not found"));
        }
        
        return res.send({ message: "Contact updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating contact with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.delete(req.params.id);
        if(!document){
            return next(new ApiError(404, "Contact not found"));
        }
        return res.send({ message: "Contact deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error deleting contact with id=${req.params.id}`));
    }
};

exports.findAllFavorite = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const documents = await contactService.findFavorite();
        return res.send(documents);
    } catch (error) {
        return next(new ApiError(500, "Error finding favorite contacts"));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const documents = await contactService.deleteAll();
        return res.send({ message: `${documents} contacts deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "Error deleting all contacts"));
    }
};